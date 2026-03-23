// ==========================================
// 1. SUPABASE CLOUD CONNECTION
// ==========================================
const supabaseUrl = 'https://eowyvxkmsepfifkhtwbg.supabase.co'; // Your actual Project URL!
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVvd3l2eGttc2VwZmlma2h0d2JnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMyNTcyMTUsImV4cCI6MjA4ODgzMzIxNX0.e2cCLRroesTQVwtlhnPZ8aw2IRgHoWhNwVmzju33FxY'; // PASTE YOUR LONG ANON KEY HERE
const supabaseClient = window.supabase.createClient(supabaseUrl, supabaseKey);

// ==========================================
// 2. DATA STRUCTURE (Your memories)
// ==========================================
const timelineData = [
    {
        date: "August 23, 2024",
        title: "The Just Friend's Stage",
        caption: "A day filled with memories, laughter and Easy Street Burger's together.",
        images: []
    },
    {
        date: "November 2, 2024",
        title: "What Are We?",
        caption: "Our time spent together in the tiny suite rooms. The cool night walks when the air was crisp and I FINALLY had the courage to make it official.",
        images: []
    },
    {
        date: "July 10, 2026",
        title: "Finally Official",
        caption: "Spending our nights on the cramped beds. Staying up late. Night's I'll never forget.",
        images: []
    },
     {
        date: "December 18, 2024",
        title: "SF Date",
        caption: "Picking you up from a random parking lot. Walking through the city. Eating tasty foods. Smelling the homeless man that robbed ice cream. A day I'll never forget.",
        images: []
    },
     {
        date: "March 9, 2025",
        title: "Hiking Date",
        caption: "A memorable hike through the scenic trails, enjoying nature and each other's company. And being EXTREMELY bloated from the Chipotle we ate before.",
        images: []
    },
     {
        date: "March 22, 2025",
        title: "FoodTruck Date",
        caption: "A walk through all the nicest food trucks in LA. Non-stop food and deliciousness. And Bragging about our step count for the day.",
        images: []
    }
    ,
     {
        date: "March 22, 2025",
        title: "You wrote me a card + Meeting Your Family",
        caption: "A card that was so wholesome and nice. A dinner that I was nervous about but ended up being so fun and memorable. Mainly when Toto spilled the water.",
        images: []
    }
    ,
     {
        date: "April 25, 2025",
        title: "First Formal",
        caption: "A night filled with food and boredom. But atleast we had eachother to laugh and make memories.",
        images: []
    }
    ,{
        date: "May 26, 2025",
        title: "Going to Santa Cruz for your Birthday",
        caption: " Two days of fun and celebration (Wink wink).",
        images: []
    }
    ,{
        date: "November 11, 2025",
        title: "Science Museum Date",
        caption: "A day filled with curiosity and exploration, discovering the wonders of science together. But mainly eating good food afterwards.",
        images: []
    }
     ,{
        date: "December 11, 2025",
        title: "Griffith Observatory Date",
        caption: "A romantic evening under the stars, gazing at the cosmos and sharing dreams together, with a whole box of pizza and cheetos.",
        images: []
    }
    ,{
        date: "December 24, 2025",
        title: "Spending Christmas With You",
        caption: "A cozy and joyful Christmas spent together with my family. Eating cake and opening presents together.",
        images: []
    }
     ,{
        date: "February 14, 2026",
        title: "Picnic Date at the Lake",
        caption: "A relaxing picnic by the lake with poke bowls from Mr.Poke. ",
        images: []
    }
];

// ==========================================
// 3. STATE & DOM ELEMENTS
// ==========================================
let currentActiveIndex = null;

const timelineSection = document.getElementById('timeline-section');
const collageSection = document.getElementById('collage-section');
const timelineContainer = document.getElementById('timeline-container');
const backBtn = document.getElementById('back-btn');

const collageDate = document.getElementById('collage-date');
const collageTitle = document.getElementById('collage-title');
const collageCaption = document.getElementById('collage-caption');
const collageGrid = document.getElementById('collage-grid');

const uploadArea = document.getElementById('upload-area');
const fileInput = document.getElementById('file-input');
const uploadBtn = document.querySelector('.upload-btn'); // Required for the uploading text animation

// ==========================================
// 4. INITIALIZATION & ANIMATIONS
// ==========================================
async function initApp() {
    await fetchCloudMemories(); // Waits for your cloud photos to load first!
    renderTimeline();
    initAnimations(); 
}

async function fetchCloudMemories() {
    const { data, error } = await supabaseClient.from('timeline').select('*');
    if (error) {
        console.error("Could not load memories:", error);
        return;
    }
    
    if (data) {
        data.forEach(savedItem => {
            const memory = timelineData.find(m => m.date === savedItem.date);
            if (memory) {
                memory.images = savedItem.image_urls || [];
            }
        });
    }
}

function initAnimations() {
    const petalContainer = document.getElementById('petal-container');
    const dotsContainer = document.getElementById('dots-container');
    const colors = ['#f9a8d4', '#fbcfe8', '#f472b6', '#e07ba6'];
    const petalCount = 45;

    // Generate Falling Petals
    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.style.position = 'absolute';
        petal.style.pointerEvents = 'none';
        
        const size = Math.random() * 8 + 6;
        const startX = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = Math.random() * 10 + 15;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        petal.style.width = `${size}px`;
        petal.style.height = `${size * 1.3}px`;
        petal.style.left = `${startX}vw`;
        petal.style.top = `-10vh`;
        petal.style.backgroundColor = color;
        petal.style.borderRadius = '70% 10% 70% 70%';
        petal.style.opacity = (Math.random() * 0.3 + 0.1).toString();
        petal.style.filter = 'blur(0.5px)';
        
        const xMovement = Math.random() * 400 - 200;
        const rotation = Math.random() * 1080;
        
        petal.animate([
            { transform: 'translate(0, 0) rotate(0deg) scale(1)', opacity: 0 },
            { opacity: 0.4, offset: 0.1 },
            { opacity: 0.4, offset: 0.9 },
            { transform: `translate(${xMovement}px, 110vh) rotate(${rotation}deg) scale(0.6)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            delay: delay * 1000,
            iterations: Infinity,
            easing: 'linear'
        });
        
        petalContainer.appendChild(petal);
    }

    // Generate Floating Glow Dust
    for (let i = 0; i < 25; i++) {
        const dot = document.createElement('div');
        dot.style.position = 'absolute';
        dot.style.borderRadius = '50%';
        dot.style.pointerEvents = 'none';
        
        const size = Math.random() * 2 + 0.5;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.backgroundColor = '#f9a8d4';
        dot.style.boxShadow = '0 0 8px #f9a8d4';
        dot.style.left = `${Math.random() * 100}vw`;
        dot.style.top = `${Math.random() * 100}vh`;
        dot.style.opacity = (Math.random() * 0.3 + 0.05).toString();
        
        dot.animate([
            { opacity: 0.05, transform: 'translate(0,0)' },
            { opacity: 0.4, transform: `translate(${Math.random()*60-30}px, ${Math.random()*60-30}px)` },
            { opacity: 0.05, transform: 'translate(0,0)' }
        ], {
            duration: Math.random() * 4000 + 4000,
            iterations: Infinity,
            easing: 'ease-in-out'
        });
        
        dotsContainer.appendChild(dot);
    }
}

// ==========================================
// 5. TIMELINE & COLLAGE LOGIC
// ==========================================
function renderTimeline() {
    timelineContainer.innerHTML = ''; 
    
    timelineData.forEach((memory, index) => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        
        const dot = document.createElement('div');
        dot.className = 'timeline-dot';
        
        const label = document.createElement('div');
        label.className = 'timeline-date-label';
        label.innerText = memory.date;

        const hoverTitle = document.createElement('div');
        hoverTitle.className = 'timeline-hover-title';
        hoverTitle.innerText = memory.title;

        item.appendChild(hoverTitle);
        item.appendChild(dot);
        item.appendChild(label);
        
        item.addEventListener('click', () => openCollage(index));
        timelineContainer.appendChild(item);
    });
}

function openCollage(index) {
    currentActiveIndex = index;
    const memory = timelineData[index];

    collageDate.innerText = memory.date;
    collageTitle.innerText = memory.title;
    collageCaption.innerText = memory.caption;
    renderCollageImages();

    timelineSection.classList.remove('active');
    setTimeout(() => {
        timelineSection.classList.add('hidden');
        collageSection.classList.remove('hidden');
        setTimeout(() => collageSection.classList.add('active'), 50);
    }, 400);
}

function closeCollage() {
    currentActiveIndex = null;
    collageSection.classList.remove('active');
    setTimeout(() => {
        collageSection.classList.add('hidden');
        timelineSection.classList.remove('hidden');
        setTimeout(() => timelineSection.classList.add('active'), 50);
    }, 400);
}

backBtn.addEventListener('click', closeCollage);

// ==========================================
// 6. IMAGE RENDERING & CLOUD UPLOADS
// ==========================================
function renderCollageImages() {
    collageGrid.innerHTML = ''; 
    const images = timelineData[currentActiveIndex].images;
    images.forEach(imgSrc => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'collage-item';
        const img = document.createElement('img');
        img.src = imgSrc;
        itemDiv.appendChild(img);
        collageGrid.appendChild(itemDiv);
    });
}

uploadArea.addEventListener('dragover', (e) => { e.preventDefault(); uploadArea.classList.add('dragover'); });
uploadArea.addEventListener('dragleave', (e) => { e.preventDefault(); uploadArea.classList.remove('dragover'); });
uploadArea.addEventListener('drop', (e) => {
    e.preventDefault(); uploadArea.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) processCloudFiles(e.dataTransfer.files);
});
fileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) processCloudFiles(e.target.files);
});

async function processCloudFiles(files) {
    if (currentActiveIndex === null) return;
    const currentMemory = timelineData[currentActiveIndex];
    let slotsAvailable = 10 - currentMemory.images.length;
    if (slotsAvailable <= 0) { alert("Maximum of 10 images reached!"); return; }

    const imageFiles = Array.from(files).filter(file => file.type.startsWith('image/')).slice(0, slotsAvailable);
    
    // Change button text so you know it's working
    const originalText = uploadBtn.innerText;
    uploadBtn.innerText = "Uploading to Cloud...";
    
    for (const file of imageFiles) {
        // Create a unique name for the file so it doesn't overwrite others
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${currentMemory.date.replace(/[^a-zA-Z0-9]/g, '_')}/${fileName}`;
        
        // 1. Upload to Storage Bucket
        const { error: uploadError } = await supabaseClient.storage.from('memories').upload(filePath, file);
        if (uploadError) {
            console.error("Error uploading image:", uploadError);
            continue;
        }

        // 2. Get Public Link
        const { data: publicUrlData } = supabaseClient.storage.from('memories').getPublicUrl(filePath);
        currentMemory.images.push(publicUrlData.publicUrl);
    }

    // 3. Save the new array of links to the Database
    const { error: dbError } = await supabaseClient.from('timeline').upsert({
        date: currentMemory.date,
        image_urls: currentMemory.images
    }, { onConflict: 'date' });

    if (dbError) console.error("Error saving to database:", dbError);

    uploadBtn.innerText = originalText;
    renderCollageImages(); // Redraw the grid with the new cloud photos!
}

// Start the app!
initApp();