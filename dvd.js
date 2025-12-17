const canvas = document.getElementById('dvdCanvas');
const ctx = canvas.getContext('2d');

let cw, ch; 
let logo;
const logoWidth = 150;
const logoHeight = 70;


function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}


function DvdLogo() {
    this.x = Math.random() * (cw - logoWidth);
    this.y = Math.random() * (ch - logoHeight);
    this.dx = 3; // Horizontal velocity
    this.dy = 3; // Vertical velocity
    this.color = getRandomColor();
    // In a real scenario, you would load an image here.
    // For this replication, we use a colored rectangle to represent the logo.
    // You can replace this with an Image object if you have a logo image file.

    this.draw = function() {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, logoWidth, logoHeight);
        // If using an image:
        // ctx.drawImage(this.image, this.x, this.y, logoWidth, logoHeight);
    };

    this.update = function() {
        // Check for collisions with canvas edges
        if (this.x + logoWidth > cw || this.x < 0) {
            this.dx = -this.dx; // Reverse horizontal direction
            this.color = getRandomColor(); // Change color
        }
        if (this.y + logoHeight > ch || this.y < 0) {
            this.dy = -this.dy; // Reverse vertical direction
            this.color = getRandomColor(); // Change color
        }

        // Update position
        this.x += this.dx;
        this.y += this.dy;
    };
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, cw, ch); // Clear canvas for the next frame

    logo.update();
    logo.draw();
}

// Initialize the canvas size and logo object
function init() {
    cw = canvas.width = window.innerWidth;
    ch = canvas.height = window.innerHeight;
    logo = new DvdLogo();
    animate();
}

// Handle window resize
window.addEventListener('resize', init);

// Start the animation
init();
