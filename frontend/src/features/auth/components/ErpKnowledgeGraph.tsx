import React, { useEffect, useRef, useState } from 'react';
import { 
  GraduationCap, Users, UserCheck, BookOpen, Network, Cpu, Briefcase, 
  Calendar, Award, FileText, FileCode, Search, Book, Clock, Home, 
  Bell, ClipboardList, CreditCard 
} from 'lucide-react';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number; // 0.6 = far, 1.0 = mid, 1.4 = near
  glow: number;
  phase: number;
  width: number;
  height: number;
  hovered: boolean;
  scale: number;
}

interface Connection {
  from: string;
  to: string;
  bendDirection: number; // 1 or -1
  bendFactor: number;    // dynamic offset
  particles: Particle[];
}

interface Particle {
  id: number;
  t: number;         // progress 0 to 1
  speed: number;     // speed
  size: number;      // particle size
  color: string;     // color gradient
  direction: 1 | -1; // 1: from -> to, -1: to -> from
  isBaseline?: boolean; // loops infinitely
}

interface BackgroundParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  opacity: number;
}

interface ExpandingRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

// 17 surrounding nodes + 1 center node (Total 18 nodes)
const nodeSpecs = [
  { id: 'center', label: 'SMART CAMPUS ERP', depth: 1.1, orbit: 0, angle: 0, icon: GraduationCap },
  // Inner Orbit (6 nodes)
  { id: 'students', label: 'Students', depth: 1.3, orbit: 1, angle: 0, icon: Users },
  { id: 'faculty', label: 'Faculty', depth: 1.0, orbit: 1, angle: 1, icon: UserCheck },
  { id: 'courses', label: 'Courses', depth: 1.0, orbit: 1, angle: 2, icon: BookOpen },
  { id: 'departments', label: 'Departments', depth: 0.8, orbit: 1, angle: 3, icon: Network },
  { id: 'ai_modules', label: 'AI Modules', depth: 1.3, orbit: 1, angle: 4, icon: Cpu },
  { id: 'placements', label: 'Placements', depth: 1.3, orbit: 1, angle: 5, icon: Briefcase },
  // Outer Orbit (11 nodes)
  { id: 'attendance', label: 'Attendance', depth: 1.0, orbit: 2, angle: 0, icon: Calendar },
  { id: 'grades', label: 'Grades', depth: 1.3, orbit: 2, angle: 1, icon: Award },
  { id: 'materials', label: 'Study Materials', depth: 0.8, orbit: 2, angle: 2, icon: FileText },
  { id: 'pyqs', label: 'PYQs', depth: 0.8, orbit: 2, angle: 3, icon: FileCode },
  { id: 'research', label: 'Research', depth: 1.0, orbit: 2, angle: 4, icon: Search },
  { id: 'library', label: 'Library', depth: 0.8, orbit: 2, angle: 5, icon: Book },
  { id: 'timetable', label: 'Time Table', depth: 0.8, orbit: 2, angle: 6, icon: Clock },
  { id: 'hostel', label: 'Hostel', depth: 1.0, orbit: 2, angle: 7, icon: Home },
  { id: 'notifications', label: 'Notifications', depth: 1.0, orbit: 2, angle: 8, icon: Bell },
  { id: 'assignments', label: 'Assignments', depth: 1.3, orbit: 2, angle: 9, icon: ClipboardList },
  { id: 'fees', label: 'Fees', depth: 0.8, orbit: 2, angle: 10, icon: CreditCard },
];

const rawConnections = [
  // Inner to Center
  { from: 'students', to: 'center' },
  { from: 'faculty', to: 'center' },
  { from: 'courses', to: 'center' },
  { from: 'departments', to: 'center' },
  { from: 'ai_modules', to: 'center' },
  { from: 'placements', to: 'center' },
  // Inner dependencies
  { from: 'students', to: 'courses' },
  { from: 'faculty', to: 'departments' },
  { from: 'departments', to: 'courses' },
  // Outer to Inner/Center
  { from: 'attendance', to: 'students' },
  { from: 'grades', to: 'students' },
  { from: 'hostel', to: 'students' },
  { from: 'fees', to: 'students' },
  { from: 'assignments', to: 'students' },
  { from: 'materials', to: 'courses' },
  { from: 'pyqs', to: 'courses' },
  { from: 'research', to: 'faculty' },
  { from: 'library', to: 'research' },
  { from: 'timetable', to: 'departments' },
  { from: 'notifications', to: 'center' },
];

export const ErpKnowledgeGraph: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodeElementsRef = useRef<{ [key: string]: HTMLDivElement | null }>({});
  
  const mouseRef = useRef({ x: 0, y: 0, rx: 0, ry: 0, isHovering: false });
  const hoveredNodeRef = useRef<string | null>(null);
  const [activeMethod, setActiveMethod] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;
    let globalRotation = 0;
    let targetRotation = 0;

    let nodes: Node[] = [];
    let connections: Connection[] = [];
    let backgroundParticles: BackgroundParticle[] = [];
    let expandingRings: ExpandingRing[] = [];
    let time = 0;

    // Resize canvas
    const setupDimensions = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      
      cx = width / 2;
      cy = height / 2;
    };

    // Calculate base orbits
    const calculateBasePositions = () => {
      const scaleFactor = Math.min(width, height) / 720;
      const innerRadius = 140 * Math.max(scaleFactor, 0.72);
      const outerRadius = 260 * Math.max(scaleFactor, 0.72);

      nodes.forEach((node) => {
        const spec = nodeSpecs.find((s) => s.id === node.id);
        if (!spec) return;

        if (spec.orbit === 0) {
          node.baseX = cx;
          node.baseY = cy;
        } else if (spec.orbit === 1) {
          const angleOffset = (spec.angle * (2 * Math.PI)) / 6;
          const radiusVar = innerRadius + (spec.angle % 2 === 0 ? 8 : -8) * scaleFactor;
          node.baseX = cx + Math.cos(angleOffset) * radiusVar;
          node.baseY = cy + Math.sin(angleOffset) * radiusVar;
        } else if (spec.orbit === 2) {
          // Adjust spacing for 11 outer nodes
          const angleOffset = (spec.angle * (2 * Math.PI)) / 11 + 0.12;
          const radiusVar = outerRadius + (spec.angle % 3 === 0 ? 12 : -12) * scaleFactor;
          node.baseX = cx + Math.cos(angleOffset) * radiusVar;
          node.baseY = cy + Math.sin(angleOffset) * radiusVar;
        }

        // Retrieve actual HTML bounds to center properly
        const el = nodeElementsRef.current[node.id];
        if (el) {
          node.width = el.offsetWidth;
          node.height = el.offsetHeight;
        }
      });
    };

    // Initialize simulation entities
    const initializeGraph = () => {
      setupDimensions();

      nodes = nodeSpecs.map((spec) => {
        return {
          id: spec.id,
          label: spec.label,
          x: cx,
          y: cy,
          baseX: cx,
          baseY: cy,
          vx: 0,
          vy: 0,
          radius: spec.id === 'center' ? 24 : 16,
          depth: spec.depth,
          glow: 0.5,
          phase: Math.random() * 100,
          width: spec.id === 'center' ? 170 : 120,
          height: spec.id === 'center' ? 44 : 32,
          hovered: false,
          scale: 1.0,
        };
      });

      calculateBasePositions();

      nodes.forEach((n) => {
        n.x = n.baseX;
        n.y = n.baseY;
      });

      // Connections with baseline flowing particles
      connections = rawConnections.map((raw) => {
        const particles: Particle[] = [];
        
        // Spawn 2 continuous baseline packets flowing along each connection
        particles.push({
          id: Math.random(),
          t: Math.random(),
          speed: 0.002 + Math.random() * 0.003,
          size: 1.4 + Math.random() * 0.8,
          color: '#34D399',
          direction: Math.random() > 0.5 ? 1 : -1,
          isBaseline: true,
        });

        particles.push({
          id: Math.random(),
          t: Math.random(),
          speed: 0.0025 + Math.random() * 0.0025,
          size: 1.0 + Math.random() * 0.6,
          color: '#10B981',
          direction: Math.random() > 0.5 ? 1 : -1,
          isBaseline: true,
        });

        return {
          from: raw.from,
          to: raw.to,
          bendDirection: Math.random() > 0.5 ? 1 : -1,
          bendFactor: 16 + Math.random() * 16,
          particles,
        };
      });

      // Setup subtle background floating stars
      backgroundParticles = [];
      const numParticles = 45;
      for (let i = 0; i < numParticles; i++) {
        backgroundParticles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
          size: Math.random() * 1.5 + 0.5,
          depth: Math.random() > 0.75 ? 1.3 : Math.random() > 0.4 ? 1.0 : 0.65,
          opacity: Math.random() * 0.25 + 0.08,
        });
      }
    };

    const getBezierPoint = (t: number, p0: {x:number, y:number}, p1: {x:number, y:number}, p2: {x:number, y:number}) => {
      const u = 1 - t;
      const tt = t * t;
      const uu = u * u;
      
      const x = uu * p0.x + 2 * u * t * p1.x + tt * p2.x;
      const y = uu * p0.y + 2 * u * t * p1.y + tt * p2.y;
      
      return { x, y };
    };

    const triggerAction = (method: 'GET' | 'POST' | 'SYNC' | 'UPLOAD' | 'DOWNLOAD') => {
      setActiveMethod(method);
      setTimeout(() => setActiveMethod(null), 2500);

      // Radial sonar expanding ring
      const centerNode = nodes.find((n) => n.id === 'center');
      if (centerNode) {
        expandingRings.push({
          x: centerNode.x,
          y: centerNode.y,
          radius: 20,
          maxRadius: Math.min(width, height) * 0.48,
          alpha: 0.7,
          speed: 4.0,
        });
      }

      // Distribute temporary visual data packets
      const outerNodes = nodes.filter((n) => n.id !== 'center');
      const count = method === 'SYNC' ? 3 : 2;
      const targets: Node[] = [];
      for (let i = 0; i < count; i++) {
        const randNode = outerNodes[Math.floor(Math.random() * outerNodes.length)];
        if (!targets.includes(randNode)) targets.push(randNode);
      }

      targets.forEach((target) => {
        const paths = connections.filter((c) => c.from === target.id || c.to === target.id);
        paths.forEach((conn) => {
          const isFrom = conn.from === target.id;
          
          if (method === 'GET') {
            conn.particles.push({
              id: Math.random(),
              t: isFrom ? 0 : 1,
              speed: 0.009 + Math.random() * 0.004,
              size: 3.2,
              color: '#34D399',
              direction: isFrom ? 1 : -1,
            });
          } else if (method === 'POST') {
            conn.particles.push({
              id: Math.random(),
              t: isFrom ? 1 : 0,
              speed: 0.009 + Math.random() * 0.004,
              size: 3.2,
              color: '#10B981',
              direction: isFrom ? -1 : 1,
            });
          } else if (method === 'SYNC') {
            for (let k = 0; k < 2; k++) {
              setTimeout(() => {
                conn.particles.push({
                  id: Math.random(),
                  t: 0,
                  speed: 0.012,
                  size: 2.5,
                  color: '#6EE7B7',
                  direction: 1,
                });
                conn.particles.push({
                  id: Math.random(),
                  t: 1,
                  speed: 0.012,
                  size: 2.5,
                  color: '#6EE7B7',
                  direction: -1,
                });
              }, k * 150);
            }
          } else if (method === 'UPLOAD') {
            for (let k = 0; k < 5; k++) {
              setTimeout(() => {
                conn.particles.push({
                  id: Math.random(),
                  t: isFrom ? 0 : 1,
                  speed: 0.015 + Math.random() * 0.005,
                  size: 1.8,
                  color: '#059669',
                  direction: isFrom ? 1 : -1,
                });
              }, k * 100);
            }
          } else if (method === 'DOWNLOAD') {
            for (let k = 0; k < 5; k++) {
              setTimeout(() => {
                conn.particles.push({
                  id: Math.random(),
                  t: isFrom ? 1 : 0,
                  speed: 0.015 + Math.random() * 0.005,
                  size: 1.8,
                  color: '#2DD4BF',
                  direction: isFrom ? -1 : 1,
                });
              }, k * 100);
            }
          }
        });
      });
    };

    initializeGraph();

    // Trigger packet bursts on interval
    const flowInterval = setInterval(() => {
      const visualActions: ('GET' | 'POST' | 'SYNC' | 'UPLOAD' | 'DOWNLOAD')[] = ['GET', 'POST', 'SYNC', 'UPLOAD', 'DOWNLOAD'];
      const action = visualActions[Math.floor(Math.random() * visualActions.length)];
      triggerAction(action);
    }, 4200);

    // Initial load sync pulse
    setTimeout(() => triggerAction('SYNC'), 800);

    // Frame runner
    const tick = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      // Interpolate rotation based on mouse offset
      targetRotation = mouseRef.current.rx * 0.05;
      globalRotation += (targetRotation - globalRotation) * 0.07;

      const cosR = Math.cos(globalRotation);
      const sinR = Math.sin(globalRotation);

      // 1. UPDATE AND DRAW BACKGROUND STARS
      backgroundParticles.forEach((bp) => {
        bp.x += bp.vx;
        bp.y += bp.vy;

        if (bp.x < 0) bp.x = width;
        if (bp.x > width) bp.x = 0;
        if (bp.y < 0) bp.y = height;
        if (bp.y > height) bp.y = 0;

        const px = mouseRef.current.rx * 15 * (bp.depth - 0.2);
        const py = mouseRef.current.ry * 15 * (bp.depth - 0.2);

        ctx.fillStyle = `rgba(255, 255, 255, ${bp.opacity * 0.3})`;
        ctx.beginPath();
        ctx.arc(bp.x + px, bp.y + py, bp.size * (bp.depth >= 1.0 ? 1.0 : 0.65), 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. COMPUTE PHYSICS FOR ERP SYSTEM NODES
      nodes.forEach((node) => {
        const dxFromCx = node.baseX - cx;
        const dyFromCy = node.baseY - cy;
        const rotatedX = dxFromCx * cosR - dyFromCy * sinR + cx;
        const rotatedY = dxFromCx * sinR + dyFromCy * cosR + cy;

        // Slow hover oscillation
        const fSpeed = 0.5 + node.depth * 0.15;
        const floatX = Math.sin(time * fSpeed + node.phase) * 8 * node.depth;
        const floatY = Math.cos(time * fSpeed * 0.9 + node.phase) * 8 * node.depth;

        // Parallax displacement
        const parallaxX = mouseRef.current.rx * 38 * (node.depth - 0.2);
        const parallaxY = mouseRef.current.ry * 38 * (node.depth - 0.2);

        const targetX = rotatedX + floatX + parallaxX;
        const targetY = rotatedY + floatY + parallaxY;

        // Bouncy spring model
        const stiffness = 0.05;
        const damping = 0.82; // underdamped oscillation
        
        const ax = (targetX - node.x) * stiffness;
        const ay = (targetY - node.y) * stiffness;

        node.vx = (node.vx + ax) * damping;
        node.vy = (node.vy + ay) * damping;

        // Mouse magnetic pull force
        if (mouseRef.current.isHovering) {
          const mdx = mouseRef.current.x - node.x;
          const mdy = mouseRef.current.y - node.y;
          const dist = Math.sqrt(mdx * mdx + mdy * mdy);
          
          if (dist < 140) {
            const pullForce = (140 - dist) / 140;
            // Magnetic attraction moves nodes closer to cursor
            node.vx += mdx * pullForce * 0.045 * node.depth;
            node.vy += mdy * pullForce * 0.045 * node.depth;
          }
        }

        node.x += node.vx;
        node.y += node.vy;

        // Breathing scale
        node.scale = 1.0 + Math.sin(time * 1.6 + node.phase) * 0.02 * node.depth;
        node.glow = 0.5 + Math.sin(time * 2.5 + node.phase) * 0.3;
      });

      // 3. DRAW EXPANIDING GLOW RINGS
      expandingRings = expandingRings.filter((ring) => {
        ring.radius += ring.speed;
        ring.alpha = 1 - ring.radius / ring.maxRadius;
        
        if (ring.alpha <= 0) return false;

        ctx.strokeStyle = `rgba(16, 185, 129, ${ring.alpha * 0.065})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.stroke();

        return true;
      });

      // 4. DRAW Curved Bezier Paths
      connections.forEach((conn) => {
        const fromNode = nodes.find((n) => n.id === conn.from);
        const toNode = nodes.find((n) => n.id === conn.to);
        if (!fromNode || !toNode) return;

        const mx = (fromNode.x + toNode.x) / 2;
        const my = (fromNode.y + toNode.y) / 2;

        const dx = toNode.x - fromNode.x;
        const dy = toNode.y - fromNode.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        const nx = -dy / dist;
        const ny = dx / dist;

        const baseBend = conn.bendDirection * conn.bendFactor;
        const waveBend = Math.sin(time * 0.7 + fromNode.phase) * 5;
        let finalBend = baseBend + waveBend;

        // Mouse connection bending response
        if (mouseRef.current.isHovering) {
          const mdx = mouseRef.current.x - mx;
          const mdy = mouseRef.current.y - my;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < 100) {
            const push = (100 - mdist) / 100;
            finalBend += (nx * mdx + ny * mdy > 0 ? 1 : -1) * push * 30;
          }
        }

        const ctrlX = mx + nx * finalBend;
        const ctrlY = my + ny * finalBend;

        const p0 = { x: fromNode.x, y: fromNode.y };
        const p1 = { x: ctrlX, y: ctrlY };
        const p2 = { x: toNode.x, y: toNode.y };

        const avgDepth = (fromNode.depth + toNode.depth) / 2;
        
        // Mixed Opacity & Variable Thickness
        ctx.strokeStyle = `rgba(16, 185, 129, ${avgDepth * (toNode.id === 'center' || fromNode.id === 'center' ? 0.12 : 0.06)})`;
        ctx.lineWidth = avgDepth * (toNode.id === 'center' || fromNode.id === 'center' ? 1.3 : 0.8);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
        ctx.stroke();

        // 5. UPDATE AND DRAW PACKETS
        conn.particles = conn.particles.filter((p) => {
          p.t += p.speed * p.direction;
          
          // Continuous Loop logic for baseline packets
          if (p.isBaseline) {
            if (p.t > 1) p.t = 0;
            if (p.t < 0) p.t = 1;
          } else {
            // Temporary burst packets terminate at ends
            if (p.t > 1 || p.t < 0) return false;
          }

          const pPos = getBezierPoint(p.t, p0, p1, p2);

          // Render high density bloom effect
          // Outer bloom glow
          ctx.fillStyle = `rgba(52, 211, 153, ${0.16 * avgDepth})`;
          ctx.beginPath();
          ctx.arc(pPos.x, pPos.y, p.size * 3.8 * avgDepth, 0, Math.PI * 2);
          ctx.fill();

          // Core packet dot
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(pPos.x, pPos.y, p.size * avgDepth, 0, Math.PI * 2);
          ctx.fill();

          return true;
        });
      });

      // 6. ANIMATE HTML OVERLAY NODES (Apple Vision Pro Glass Effects)
      nodes.forEach((node) => {
        const el = nodeElementsRef.current[node.id];
        if (el) {
          const w = node.width || el.offsetWidth;
          const h = node.height || el.offsetHeight;

          // Set hovered state from the ref
          node.hovered = (hoveredNodeRef.current === node.id);

          // Double layer blur, scale, position
          el.style.transform = `translate3d(${node.x - w / 2}px, ${node.y - h / 2}px, 0) scale(${node.scale})`;
          el.style.zIndex = String(Math.round(node.depth * 100));
          
          // Modify opacity based on depth
          if (node.depth < 1.0) {
            el.style.opacity = '0.7';
          } else {
            el.style.opacity = '1.0';
          }

          // Compute pulse glow effect on border shadow dynamically
          if (node.id === 'center') {
            const bloomGlow = 25 + node.glow * 15;
            el.style.boxShadow = `0 0 ${bloomGlow}px rgba(16, 185, 129, 0.22), inset 0 1px 0 rgba(255,255,255,0.06), inset 0 0 15px rgba(16, 185, 129, 0.1)`;
          } else {
            const glowOpacity = node.hovered ? 0.35 : 0.08 + node.glow * 0.08;
            const glowSpread = node.hovered ? 25 : 12;
            el.style.boxShadow = `0 0 ${glowSpread}px rgba(16, 185, 129, ${glowOpacity}), inset 0 1px 0 rgba(255,255,255,0.03), inset 0 0 8px rgba(16, 185, 129, 0.03)`;
          }
        }
      });

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    // Attach mouse tracking on container
    const container = containerRef.current;
    
    const handleMouseMove = (e: MouseEvent) => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      mouseRef.current.x = x;
      mouseRef.current.y = y;
      mouseRef.current.rx = (x / width) - 0.5;
      mouseRef.current.ry = (y / height) - 0.5;
      mouseRef.current.isHovering = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isHovering = false;
      mouseRef.current.rx = 0;
      mouseRef.current.ry = 0;
    };

    const handleCanvasClick = () => {
      const visualActions: ('GET' | 'POST' | 'SYNC' | 'UPLOAD' | 'DOWNLOAD')[] = ['GET', 'POST', 'SYNC', 'UPLOAD', 'DOWNLOAD'];
      const action = visualActions[Math.floor(Math.random() * visualActions.length)];
      triggerAction(action);
    };

    window.addEventListener('resize', () => {
      setupDimensions();
      calculateBasePositions();
    });

    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
      container.addEventListener('click', handleCanvasClick);
    }

    calculateBasePositions();

    return () => {
      clearInterval(flowInterval);
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', () => {});
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
        container.removeEventListener('click', handleCanvasClick);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden flex items-center justify-center select-none bg-[#07090D]">
      {/* Matte charcoal background grid dots */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.035]" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.05) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Soft emerald fog behind the graph core (ambient bloom) */}
      <div className="absolute w-[650px] h-[650px] rounded-full bg-[#10B981]/[0.016] blur-[150px] pointer-events-none z-0 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute w-[800px] h-[800px] rounded-full bg-[#0b1016]/[0.8] blur-[100px] pointer-events-none z-0 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
      
      {/* Background canvas for connection lines and particles */}
      <canvas ref={canvasRef} className="absolute inset-0 z-10 pointer-events-none" />
      
      {/* HTML nodes overlay with backdrop blur & Lucide icons */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {nodeSpecs.map((spec) => {
          const IconComponent = spec.icon;
          const isCenter = spec.id === 'center';
          
          return (
            <div
              key={spec.id}
              ref={(el) => {
                nodeElementsRef.current[spec.id] = el;
              }}
              data-node-id={spec.id}
              onMouseEnter={() => { hoveredNodeRef.current = spec.id; }}
              onMouseLeave={() => { hoveredNodeRef.current = null; }}
              className={`absolute left-0 top-0 pointer-events-auto cursor-pointer select-none rounded-[16px] border backdrop-blur-md transition-all duration-300 ${
                isCenter
                  ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-100 px-5 py-3 font-bold text-sm flex items-center space-x-2.5 shadow-[0_0_35px_rgba(16,185,129,0.18),inset_0_1px_0_rgba(255,255,255,0.05),inset_0_0_12px_rgba(16,185,129,0.06)]'
                  : 'bg-[rgba(20,24,30,0.72)] hover:bg-[#171D26] border-white/[0.08] hover:border-emerald-500/35 text-zinc-400 hover:text-emerald-400 px-3.5 py-2.5 text-xs flex items-center space-x-2 shadow-md shadow-black/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.03),inset_0_0_8px_rgba(16,185,129,0.02)]'
              }`}
              style={{
                transform: 'translate3d(0px, 0px, 0) scale(1)',
                transformOrigin: 'center center',
              }}
            >
              {/* Pulsing indicator dot */}
              <span className={`w-1.5 h-1.5 rounded-full ${isCenter ? 'bg-emerald-400' : 'bg-emerald-500'} animate-pulse`} />
              
              {/* Icon */}
              <IconComponent className={`${isCenter ? 'h-5 w-5 text-emerald-400' : 'h-4 w-4 text-zinc-400 group-hover:text-emerald-400'}`} />
              
              {/* Label */}
              <span className="font-semibold tracking-wide">{spec.label}</span>
            </div>
          );
        })}
      </div>
      
      {/* Active Method Pill Indicator */}
      <div className="absolute bottom-6 left-6 z-30 flex items-center space-x-2.5 pointer-events-none">
        <div className="flex space-x-1.5 bg-[#090B10]/80 border border-white/5 backdrop-blur-md rounded-full px-3 py-1.5">
          <span className={`w-2 h-2 rounded-full ${activeMethod ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-700'}`} />
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-black">
            System Network:
          </span>
          <span className="text-[10px] font-black text-emerald-400 min-w-[60px] uppercase tracking-wider">
            {activeMethod || 'Listening'}
          </span>
        </div>
      </div>
    </div>
  );
};
export default ErpKnowledgeGraph;
