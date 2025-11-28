// 3D Acoustic Modeling Demo
class AcousticModel {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width = this.canvas.offsetWidth;
        this.height = this.canvas.height = this.canvas.offsetHeight;
        this.animationId = null;
        this.isPlaying = false;
        this.time = 0;
        
        // 3D building structure (represented in 2D perspective)
        this.building = {
            x: this.width / 2,
            y: this.height / 2,
            width: 200,
            height: 150,
            depth: 100
        };
        
        // Sound sources
        this.soundSources = [
            { x: this.width / 2 - 100, y: this.height / 2, phase: 0 },
            { x: this.width / 2 + 100, y: this.height / 2, phase: Math.PI / 2 }
        ];
        
        // Wave particles
        this.waves = [];
        
        this.init();
    }
    
    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.width = this.canvas.width = this.canvas.offsetWidth;
        this.height = this.canvas.height = this.canvas.offsetHeight;
        this.building.x = this.width / 2;
        this.building.y = this.height / 2;
    }
    
    start() {
        if (!this.isPlaying) {
            this.isPlaying = true;
            this.animate();
        }
    }
    
    stop() {
        this.isPlaying = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
    
    reset() {
        this.stop();
        this.time = 0;
        this.waves = [];
        this.draw();
    }
    
    animate() {
        if (!this.isPlaying) return;
        
        this.time += 0.02;
        this.update();
        this.draw();
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    update() {
        // Generate new waves from sound sources
        if (Math.random() < 0.3) {
            this.soundSources.forEach((source, index) => {
                this.waves.push({
                    x: source.x,
                    y: source.y,
                    radius: 0,
                    maxRadius: 300,
                    speed: 2 + Math.random(),
                    phase: source.phase + this.time,
                    opacity: 1,
                    frequency: 440 + index * 100
                });
            });
        }
        
        // Update waves
        this.waves = this.waves.filter(wave => {
            wave.radius += wave.speed;
            wave.opacity = 1 - (wave.radius / wave.maxRadius);
            return wave.radius < wave.maxRadius && wave.opacity > 0;
        });
    }
    
    draw() {
        // Clear canvas with gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, this.width, this.height);
        gradient.addColorStop(0, 'rgba(0, 96, 100, 0.5)');
        gradient.addColorStop(1, 'rgba(0, 151, 167, 0.3)');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Draw building structure (3D perspective)
        this.drawBuilding();
        
        // Draw sound waves
        this.waves.forEach(wave => {
            this.drawWave(wave);
        });
        
        // Draw sound sources
        this.soundSources.forEach(source => {
            this.drawSoundSource(source);
        });
        
        // Draw acoustic field visualization
        this.drawAcousticField();
    }
    
    drawBuilding() {
        const { x, y, width, height, depth } = this.building;
        
        // Front face
        this.ctx.fillStyle = 'rgba(250, 250, 250, 0.2)';
        this.ctx.fillRect(x - width / 2, y - height / 2, width, height);
        
        // Outline
        this.ctx.strokeStyle = '#FFB300';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x - width / 2, y - height / 2, width, height);
        
        // 3D perspective lines
        const perspective = 0.3;
        this.ctx.strokeStyle = 'rgba(255, 179, 0, 0.5)';
        this.ctx.beginPath();
        this.ctx.moveTo(x - width / 2, y - height / 2);
        this.ctx.lineTo(x - width / 2 + depth * perspective, y - height / 2 - depth * perspective);
        this.ctx.moveTo(x + width / 2, y - height / 2);
        this.ctx.lineTo(x + width / 2 + depth * perspective, y - height / 2 - depth * perspective);
        this.ctx.moveTo(x + width / 2, y + height / 2);
        this.ctx.lineTo(x + width / 2 + depth * perspective, y + height / 2 - depth * perspective);
        this.ctx.stroke();
        
        // Back face
        this.ctx.strokeRect(
            x - width / 2 + depth * perspective,
            y - height / 2 - depth * perspective,
            width,
            height
        );
        
        // Interior lines (acoustic zones)
        this.ctx.strokeStyle = 'rgba(102, 187, 106, 0.3)';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.moveTo(x, y - height / 2);
        this.ctx.lineTo(x, y + height / 2);
        this.ctx.moveTo(x - width / 2, y);
        this.ctx.lineTo(x + width / 2, y);
        this.ctx.stroke();
    }
    
    drawWave(wave) {
        const { x, y, radius, opacity, phase } = wave;
        
        // Outer wave
        this.ctx.strokeStyle = `rgba(255, 179, 0, ${opacity * 0.6})`;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.stroke();
        
        // Inner wave (higher frequency)
        if (radius > 20) {
            this.ctx.strokeStyle = `rgba(102, 187, 106, ${opacity * 0.4})`;
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.arc(x, y, radius * 0.7, 0, Math.PI * 2);
            this.ctx.stroke();
        }
        
        // Wave interference pattern
        const interference = Math.sin(phase + radius * 0.1) * 0.5 + 0.5;
        this.ctx.fillStyle = `rgba(0, 151, 167, ${opacity * interference * 0.3})`;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fill();
    }
    
    drawSoundSource(source) {
        const { x, y, phase } = source;
        
        // Pulsing source
        const pulse = Math.sin(this.time * 5 + phase) * 0.3 + 0.7;
        
        this.ctx.fillStyle = `rgba(255, 179, 0, ${pulse})`;
        this.ctx.beginPath();
        this.ctx.arc(x, y, 8, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.strokeStyle = `rgba(255, 179, 0, ${pulse * 0.5})`;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(x, y, 15, 0, Math.PI * 2);
        this.ctx.stroke();
    }
    
    drawAcousticField() {
        // Draw acoustic intensity field
        const gridSize = 20;
        for (let x = 0; x < this.width; x += gridSize) {
            for (let y = 0; y < this.height; y += gridSize) {
                let intensity = 0;
                
                // Calculate intensity from all waves
                this.waves.forEach(wave => {
                    const dist = Math.sqrt(
                        Math.pow(x - wave.x, 2) + Math.pow(y - wave.y, 2)
                    );
                    if (dist < wave.radius && dist > wave.radius - 20) {
                        intensity += wave.opacity * (1 - Math.abs(dist - wave.radius) / 20);
                    }
                });
                
                if (intensity > 0.1) {
                    this.ctx.fillStyle = `rgba(102, 187, 106, ${Math.min(intensity, 0.3)})`;
                    this.ctx.fillRect(x, y, gridSize, gridSize);
                }
            }
        }
    }
}

// Sound Propagation Simulator
class SoundPropagationSimulator {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width = this.canvas.offsetWidth;
        this.height = this.canvas.height = this.canvas.offsetHeight;
        this.animationId = null;
        this.isRunning = false;
        this.time = 0;
        
        // Simulation parameters
        this.sourceX = 0.5;
        this.frequency = 440;
        this.absorption = 30;
        
        // Room dimensions
        this.room = {
            x: this.width * 0.1,
            y: this.height * 0.1,
            width: this.width * 0.8,
            height: this.height * 0.8
        };
        
        // Sound particles
        this.particles = [];
        this.wavefronts = [];
        
        this.init();
    }
    
    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        // Setup controls
        const sourceXSlider = document.getElementById('sourceX');
        const frequencySlider = document.getElementById('frequency');
        const absorptionSlider = document.getElementById('absorption');
        
        if (sourceXSlider) {
            sourceXSlider.addEventListener('input', (e) => {
                this.sourceX = e.target.value / 100;
                this.reset();
            });
        }
        
        if (frequencySlider) {
            frequencySlider.addEventListener('input', (e) => {
                this.frequency = parseInt(e.target.value);
                document.getElementById('frequencyValue').textContent = `${this.frequency} Hz`;
                this.reset();
            });
        }
        
        if (absorptionSlider) {
            absorptionSlider.addEventListener('input', (e) => {
                this.absorption = parseInt(e.target.value);
                document.getElementById('absorptionValue').textContent = `${this.absorption}%`;
            });
        }
        
        const startBtn = document.getElementById('startSimulation');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                if (this.isRunning) {
                    this.stop();
                    startBtn.textContent = 'Start Simulation';
                } else {
                    this.start();
                    startBtn.textContent = 'Stop Simulation';
                }
            });
        }
        
        this.draw();
    }
    
    resize() {
        this.width = this.canvas.width = this.canvas.offsetWidth;
        this.height = this.canvas.height = this.canvas.offsetHeight;
        this.room = {
            x: this.width * 0.1,
            y: this.height * 0.1,
            width: this.width * 0.8,
            height: this.height * 0.8
        };
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.time = 0;
            this.particles = [];
            this.wavefronts = [];
            this.animate();
        }
    }
    
    stop() {
        this.isRunning = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
    
    reset() {
        this.stop();
        this.time = 0;
        this.particles = [];
        this.wavefronts = [];
        this.draw();
    }
    
    animate() {
        if (!this.isRunning) return;
        
        this.time += 0.016; // ~60fps
        this.update();
        this.draw();
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    update() {
        const sourceX = this.room.x + this.sourceX * this.room.width;
        const sourceY = this.room.y + this.room.height / 2;
        
        // Generate new particles
        if (this.time % (1 / this.frequency * 60) < 0.5) {
            for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 8) {
                this.particles.push({
                    x: sourceX,
                    y: sourceY,
                    vx: Math.cos(angle) * 3,
                    vy: Math.sin(angle) * 3,
                    life: 1,
                    frequency: this.frequency
                });
            }
            
            // Create wavefront
            this.wavefronts.push({
                x: sourceX,
                y: sourceY,
                radius: 0,
                intensity: 1,
                frequency: this.frequency
            });
        }
        
        // Update particles
        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life -= 0.01;
            
            // Bounce off walls with absorption
            const absorptionFactor = 1 - this.absorption / 100;
            
            if (particle.x < this.room.x || particle.x > this.room.x + this.room.width) {
                particle.vx *= -absorptionFactor;
                particle.x = Math.max(this.room.x, Math.min(this.room.x + this.room.width, particle.x));
            }
            if (particle.y < this.room.y || particle.y > this.room.y + this.room.height) {
                particle.vy *= -absorptionFactor;
                particle.y = Math.max(this.room.y, Math.min(this.room.y + this.room.height, particle.y));
            }
            
            return particle.life > 0 && 
                   particle.x >= this.room.x && particle.x <= this.room.x + this.room.width &&
                   particle.y >= this.room.y && particle.y <= this.room.y + this.room.height;
        });
        
        // Update wavefronts
        this.wavefronts = this.wavefronts.filter(wave => {
            wave.radius += 2;
            wave.intensity *= (1 - this.absorption / 200);
            return wave.intensity > 0.01 && wave.radius < Math.max(this.room.width, this.room.height) * 1.5;
        });
    }
    
    draw() {
        // Clear canvas
        const gradient = this.ctx.createLinearGradient(0, 0, this.width, this.height);
        gradient.addColorStop(0, 'rgba(0, 96, 100, 0.5)');
        gradient.addColorStop(1, 'rgba(0, 151, 167, 0.3)');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Draw room
        this.drawRoom();
        
        // Draw wavefronts
        this.wavefronts.forEach(wave => {
            this.drawWavefront(wave);
        });
        
        // Draw particles
        this.particles.forEach(particle => {
            this.drawParticle(particle);
        });
        
        // Draw sound source
        const sourceX = this.room.x + this.sourceX * this.room.width;
        const sourceY = this.room.y + this.room.height / 2;
        this.drawSoundSource(sourceX, sourceY);
        
        // Draw acoustic intensity map
        this.drawIntensityMap();
    }
    
    drawRoom() {
        // Room outline
        this.ctx.strokeStyle = '#FFB300';
        this.ctx.lineWidth = 3;
        this.ctx.strokeRect(this.room.x, this.room.y, this.room.width, this.room.height);
        
        // Room fill
        this.ctx.fillStyle = 'rgba(250, 250, 250, 0.05)';
        this.ctx.fillRect(this.room.x, this.room.y, this.room.width, this.room.height);
        
        // Grid lines for reference
        this.ctx.strokeStyle = 'rgba(255, 179, 0, 0.1)';
        this.ctx.lineWidth = 1;
        const gridSize = 50;
        for (let x = this.room.x; x <= this.room.x + this.room.width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, this.room.y);
            this.ctx.lineTo(x, this.room.y + this.room.height);
            this.ctx.stroke();
        }
        for (let y = this.room.y; y <= this.room.y + this.room.height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(this.room.x, y);
            this.ctx.lineTo(this.room.x + this.room.width, y);
            this.ctx.stroke();
        }
    }
    
    drawWavefront(wave) {
        const { x, y, radius, intensity, frequency } = wave;
        
        // Main wavefront
        this.ctx.strokeStyle = `rgba(255, 179, 0, ${intensity * 0.6})`;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.stroke();
        
        // Secondary wavefront (interference pattern)
        if (radius > 30) {
            this.ctx.strokeStyle = `rgba(102, 187, 106, ${intensity * 0.3})`;
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.arc(x, y, radius * 0.8, 0, Math.PI * 2);
            this.ctx.stroke();
        }
    }
    
    drawParticle(particle) {
        const { x, y, life } = particle;
        
        this.ctx.fillStyle = `rgba(102, 187, 106, ${life * 0.8})`;
        this.ctx.beginPath();
        this.ctx.arc(x, y, 2, 0, Math.PI * 2);
        this.ctx.fill();
    }
    
    drawSoundSource(x, y) {
        const pulse = Math.sin(this.time * 10) * 0.3 + 0.7;
        
        this.ctx.fillStyle = `rgba(255, 179, 0, ${pulse})`;
        this.ctx.beginPath();
        this.ctx.arc(x, y, 10, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.strokeStyle = `rgba(255, 179, 0, ${pulse * 0.5})`;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(x, y, 20, 0, Math.PI * 2);
        this.ctx.stroke();
    }
    
    drawIntensityMap() {
        // Draw acoustic intensity as heat map
        const gridSize = 15;
        for (let x = this.room.x; x < this.room.x + this.room.width; x += gridSize) {
            for (let y = this.room.y; y < this.room.y + this.room.height; y += gridSize) {
                let intensity = 0;
                
                // Calculate intensity from wavefronts
                this.wavefronts.forEach(wave => {
                    const dist = Math.sqrt(
                        Math.pow(x - wave.x, 2) + Math.pow(y - wave.y, 2)
                    );
                    const diff = Math.abs(dist - wave.radius);
                    if (diff < 15) {
                        intensity += wave.intensity * (1 - diff / 15);
                    }
                });
                
                // Calculate intensity from particles
                this.particles.forEach(particle => {
                    const dist = Math.sqrt(
                        Math.pow(x - particle.x, 2) + Math.pow(y - particle.y, 2)
                    );
                    if (dist < 30) {
                        intensity += particle.life * (1 - dist / 30) * 0.1;
                    }
                });
                
                if (intensity > 0.05) {
                    const alpha = Math.min(intensity, 0.4);
                    this.ctx.fillStyle = `rgba(102, 187, 106, ${alpha})`;
                    this.ctx.fillRect(x, y, gridSize, gridSize);
                }
            }
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize acoustic modeling demo
    const acousticDemo = new AcousticModel('acousticCanvas');
    
    // Demo controls
    const playBtn = document.getElementById('playDemo');
    const resetBtn = document.getElementById('resetDemo');
    
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            if (acousticDemo.isPlaying) {
                acousticDemo.stop();
                playBtn.textContent = 'Play Simulation';
            } else {
                acousticDemo.start();
                playBtn.textContent = 'Pause';
            }
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            acousticDemo.reset();
            if (playBtn) playBtn.textContent = 'Play Simulation';
        });
    }
    
    // Initialize sound propagation simulator
    const simulator = new SoundPropagationSimulator('simulatorCanvas');
    
    // Initial draw
    acousticDemo.draw();
});

