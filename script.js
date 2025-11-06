// --- START JAVASCRIPT ---

document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu on link click
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });

    // --- App Mockup Interaction Logic ---
    
    // App Panel Elements
    const parseButton = document.getElementById('parse-button');
    const parseText = document.getElementById('parse-text');
    const parseLoader = document.getElementById('parse-loader');
    const sceneList = document.getElementById('scene-list');
    const scenePlaceholder = document.getElementById('scene-placeholder');

    const generatorPlaceholder = document.getElementById('generator-placeholder');
    const generatorContent = document.getElementById('generator-content');
    const promptInput = document.getElementById('prompt-input');
    
    const generateButton = document.getElementById('generate-button');
    const generateText = document.getElementById('generate-text');
    const generateLoader = document.getElementById('generate-loader');
    
    const imageOutput = document.getElementById('image-output');
    const imagePlaceholder = document.getElementById('image-placeholder');
    const generatedImage = document.getElementById('generated-image');
    
    const storyboardTimeline = document.getElementById('storyboard-timeline');
    const storyboardPlaceholder = document.getElementById('storyboard-placeholder');

    // Mock Data
    const mockScenes = [
        { 
            id: 1, 
            scene: "SCENE 1: INT. COFFEE SHOP - NIGHT", 
            desc: "JANE (30s) sips her coffee, alone.",
            prompt: "Wide shot, dark coffee shop at night, film noir style. A woman (JANE, 30s) sits alone at a small table, sipping coffee, looking contemplative."
        },
        { 
            id: 2, 
            scene: "SCENE 1: (CONTINUED)", 
            desc: "A MAN (40s) watches her from the bar.",
            prompt: "Medium shot from Jane's POV. A man (40s) in a trench coat watches her from the dimly lit bar, partially obscured by shadows."
        },
        {
            id: 3,
            scene: "SCENE 1: (CONTINUED)",
            desc: "CLOSE UP on JANE. She notices him.",
            prompt: "Close up on Jane (30s). Her eyes narrow slightly as she notices the man watching her. Subtle fear and curiosity."
        }
    ];

    // Mock generated images (storyboard sketches)
    const mockGeneratedImages = [
        'https://images.unsplash.com/photo-1533003063232-2114d5c6239c?w=600&h=400&fit=crop&q=80', // sketch of face
        'https://images.unsplash.com/photo-1591122152223-b64d8b8c9b4f?w=600&h=400&fit=crop&q=80', // sketch of street
        'https://images.unsplash.com/photo-1580130248472-ba0b42c6121b?w=600&h=400&fit=crop&q=80'  // sketch of car
    ];
    
    let storyboardPanelCount = 0;
    let currentImageIndex = 0;

    // 1. Parse Button Click
    parseButton.addEventListener('click', () => {
        // Show loader
        parseText.classList.add('hidden');
        parseLoader.classList.remove('hidden');
        parseButton.disabled = true;
        
        // Simulate AI parsing time
        setTimeout(() => {
            // Hide loader
            parseText.classList.remove('hidden');
            parseLoader.classList.add('hidden');
            parseButton.disabled = false;
            
            // Populate scene list
            scenePlaceholder.classList.add('hidden');
            sceneList.innerHTML = ''; // Clear list
            
            mockScenes.forEach(scene => {
                const sceneElement = document.createElement('div');
                sceneElement.className = 'bg-gray-800 p-3 rounded-lg cursor-pointer hover:bg-gray-700 border border-gray-700 transition-colors scene-item';
                sceneElement.innerHTML = `
                    <p class="font-semibold text-white">${scene.scene}</p>
                    <p class="text-sm text-gray-300">${scene.desc}</p>
                `;
                // Store mock data on the element
                sceneElement.dataset.prompt = scene.prompt;
                sceneElement.dataset.desc = `${scene.scene} - ${scene.desc}`;
                
                sceneList.appendChild(sceneElement);
            });

            // Add click listeners to new scene items
            addSceneClickListeners();

        }, 1500); // 1.5 second delay
    });

    // 2. Scene Item Click
    function addSceneClickListeners() {
        document.querySelectorAll('.scene-item').forEach(item => {
            item.addEventListener('click', () => {
                // Highlight selected item
                document.querySelectorAll('.scene-item').forEach(i => i.classList.remove('ring-2', 'ring-yellow-500'));
                item.classList.add('ring-2', 'ring-yellow-500');
                
                // Show generator content
                generatorPlaceholder.classList.add('hidden');
                generatorContent.classList.remove('hidden');
                
                // Populate prompt
                promptInput.value = item.dataset.prompt;
                
                // Store description for generate button
                generateButton.dataset.desc = item.dataset.desc;

                // Reset image output
                generatedImage.classList.add('hidden');
                imagePlaceholder.classList.remove('hidden');
                imagePlaceholder.innerText = "Image will appear here";
            });
        });
    }
    
    // 3. Generate Button Click
    generateButton.addEventListener('click', () => {
        const prompt = promptInput.value;
        if (!prompt) return;

        // Show loader
        generateText.classList.add('hidden');
        generateLoader.classList.remove('hidden');
        generateButton.disabled = true;

        // Clear previous image
        generatedImage.classList.add('hidden');
        imagePlaceholder.classList.remove('hidden');
        imagePlaceholder.innerText = "Generating...";

        // Simulate AI generation time
        setTimeout(() => {
            // Hide loader
            generateText.classList.remove('hidden');
            generateLoader.classList.add('hidden');
            generateButton.disabled = false;
            
            // Show a realistic mock image
            // Cycle through the mock images
            const imageUrl = mockGeneratedImages[currentImageIndex];
            currentImageIndex = (currentImageIndex + 1) % mockGeneratedImages.length; // Move to next image, loop back to 0
            
            generatedImage.src = imageUrl;
            generatedImage.classList.remove('hidden');
            imagePlaceholder.classList.add('hidden');

            // Add to storyboard timeline
            storyboardPanelCount++;
            storyboardPlaceholder.classList.add('hidden');
            
            const panelElement = document.createElement('div');
            panelElement.className = 'bg-gray-800 p-2 rounded-lg flex items-center space-x-3 border border-gray-700 panel-item';
            panelElement.innerHTML = `
                <i class="fa-solid fa-grip-vertical text-gray-500 cursor-grab"></i>
                <img src="${imageUrl}" alt="Storyboard panel" class="w-20 h-14 object-cover rounded-md bg-gray-700">
                <div class="flex-1">
                    <p class="text-sm font-medium text-white">Panel ${storyboardPanelCount}</p>
                    <p class="text-xs text-gray-400 truncate">${generateButton.dataset.desc || 'New Panel'}</p>
                </div>
                <button class="text-gray-500 hover:text-red-500 delete-panel"><i class="fa-solid fa-trash"></i></button>
            `;
            storyboardTimeline.appendChild(panelElement);
            
            // Add delete functionality to the new panel
            panelElement.querySelector('.delete-panel').addEventListener('click', (e) => {
                // Use currentTarget to ensure we get the button, even if user clicks the icon
                e.currentTarget.closest('.panel-item').remove();
                
                // Show placeholder if timeline is empty
                if (storyboardTimeline.children.length === 1) { // Only placeholder left
                    storyboardPlaceholder.classList.remove('hidden');
                }
            });

            // Scroll timeline to bottom
            storyboardTimeline.scrollTop = storyboardTimeline.scrollHeight;

        }, 2500); // 2.5 second delay
    });

    // Add initial delete functionality (in case you add static panels later)
    document.querySelectorAll('.delete-panel').forEach(button => {
        button.addEventListener('click', (e) => {
            e.currentTarget.closest('.panel-item').remove();
            
            // Show placeholder if timeline is empty
            if (storyboardTimeline.children.length === 1) { // Only placeholder left
                storyboardPlaceholder.classList.remove('hidden');
            }
        });
    });

});
// --- END JAVASCRIPT ---