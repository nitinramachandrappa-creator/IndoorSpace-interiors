/* ==========================================
   indoorspace interiors | JavaScript Logic
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. STICKY NAVBAR & NAVIGATION HIGHLIGHT
    // ==========================================
    const navbar = document.getElementById('navbar');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky class toggle
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting on scroll
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initial check


    // ==========================================
    // 2. MOBILE MENU TOGGLE
    // ==========================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const dropdownTrigger = document.querySelector('.dropdown-trigger');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-item:not(.dropdown-trigger > a), .dropdown-menu a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Dropdown toggle on mobile touch
    if (window.innerWidth <= 768) {
        dropdownTrigger.addEventListener('click', (e) => {
            if (e.target.closest('a') && !e.target.closest('.dropdown-menu')) {
                e.preventDefault();
                dropdownTrigger.classList.toggle('active');
            }
        });
    }


    // ==========================================
    // 3. SCROLL REVEAL ANIMATIONS
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                // Optional: Unobserve after revealing
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach((el, index) => {
        // Stagger effects on grid cards by adding delays dynamically
        if (el.classList.contains('benefit-card')) {
            el.classList.add(`delay-${(index % 4) + 1}`);
        }
        revealObserver.observe(el);
    });


    // ==========================================
    // 4. MAGAZINE FILTERING
    // ==========================================
    const categoryPills = document.querySelectorAll('.category-pill');
    const magazineCards = document.querySelectorAll('.magazine-card');

    categoryPills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Toggle active pill
            categoryPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');

            const selectedCat = pill.getAttribute('data-category');

            magazineCards.forEach(card => {
                const cardCat = card.getAttribute('data-category');
                
                if (selectedCat === 'all' || cardCat === selectedCat) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });


    // ==========================================
    // 5. GALLERY FILTERING
    // ==========================================
    const filterTabs = document.querySelectorAll('.filter-tab');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const activeFilter = tab.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const itemCat = item.getAttribute('data-category');
                
                if (activeFilter === 'all' || itemCat === activeFilter) {
                    item.classList.remove('hidden');
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 350);
                }
            });
        });
    });


    // ==========================================
    // 6. VIDEO SHOWCASE PLAYLIST DASHBOARD
    // ==========================================
    const showcasePlayer = document.getElementById('showcasePlayer');
    const playlistItems = document.querySelectorAll('.playlist-item');
    const currentVideoTitle = document.getElementById('currentVideoTitle');
    const currentVideoDesc = document.getElementById('currentVideoDesc');
    const videoOverlay = document.getElementById('videoOverlay');
    const overlayPlayBtn = document.getElementById('overlayPlayBtn');

    // Background music player for tour videos
    const defaultBgm = 'assets/soothing-bgm.mp3';
    const tourBgm = new Audio(defaultBgm);
    tourBgm.loop = true;
    tourBgm.volume = 0.35;
    tourBgm.preload = 'auto';
    let activeBgmSrc = defaultBgm;

    const setTourBgmSource = (src) => {
        const nextSrc = src || defaultBgm;
        if (activeBgmSrc === nextSrc) return;
        tourBgm.pause();
        tourBgm.src = nextSrc;
        tourBgm.currentTime = 0;
        tourBgm.load();
        activeBgmSrc = nextSrc;
    };

    // Force player to be muted by default so it doesn't overlap sound
    showcasePlayer.muted = true;

    const playVideo = () => {
        showcasePlayer.muted = true;
        showcasePlayer.play();
        tourBgm.play().catch(e => console.log('Audio autoplay prevented: ', e));
        videoOverlay.classList.add('hidden');
    };

    const pauseVideo = () => {
        showcasePlayer.pause();
        tourBgm.pause();
        videoOverlay.classList.remove('hidden');
    };

    overlayPlayBtn.addEventListener('click', playVideo);
    videoOverlay.addEventListener('click', playVideo);

    showcasePlayer.addEventListener('play', () => {
        showcasePlayer.muted = true;
        tourBgm.play().catch(e => console.log('Audio play failed: ', e));
        videoOverlay.classList.add('hidden');
    });

    showcasePlayer.addEventListener('pause', () => {
        tourBgm.pause();
        videoOverlay.classList.remove('hidden');
    });

    showcasePlayer.addEventListener('ended', () => {
        tourBgm.pause();
        tourBgm.currentTime = 0;
    });

    playlistItems.forEach(item => {
        item.addEventListener('click', () => {
            // Active state toggle
            playlistItems.forEach(p => p.classList.remove('active'));
            item.classList.add('active');

            // Get the background music for this tour
            const videoBgm = item.getAttribute('data-audio-src') || defaultBgm;
            setTourBgmSource(videoBgm);

            // Get video details
            const videoSrc = item.getAttribute('data-video-src');
            const videoTitle = item.getAttribute('data-video-title');
            const videoDesc = item.getAttribute('data-video-desc');
            const videoPoster = item.getAttribute('data-poster');

            // Update main player
            showcasePlayer.src = videoSrc;
            showcasePlayer.poster = videoPoster;
            currentVideoTitle.textContent = videoTitle;
            currentVideoDesc.textContent = videoDesc;
            
            // Auto play the new selection
            setTimeout(() => {
                playVideo();
            }, 150);
        });
    });


    // ==========================================
    // 7. INTERACTIVE LIGHTBOX DETAILS MODAL
    // ==========================================
    const detailsModal = document.getElementById('detailsModal');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalActiveImg = document.getElementById('modalActiveImg');
    const modalTag = document.getElementById('modalTag');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalSpecsBox = document.getElementById('modalSpecsBox');
    const modalSpecsList = document.getElementById('modalSpecsList');
    const modalActionBtn = document.getElementById('modalActionBtn');

    // Editorial Content for Magazine Guides
    const editorialGuides = {
        'ceiling-guide': {
            tag: 'Ceiling Design Guide',
            title: '10 Exquisite False Ceiling Designs to Elevate Your Living Room',
            desc: `False ceilings are no longer just architectural solutions to cover cables or structural flaws; they are now a primary design statement. 

By layering gypsum boards, integrating solid wooden slats, and choosing strategic warm profile cove lighting, you can completely manipulate the perceived volume and height of your living area.

In modern Indian apartments, a popular approach is combining warm wood panels with matte white perimeter borders. Cove LED strip lights (3000K Warm White) create a floating ceiling illusion that adds warmth and a cozy evening mood.`,
            specs: {
                'Ceiling Material': 'Saint-Gobain Gypsum Board & Veneer Slats',
                'Lighting Design': 'Cove lighting LEDs (12W/m) & COB Spotlights (3W)',
                'Finish': 'Bespoke PU Polish & Matte Emulsion Paint',
                'Avg. Installation Time': '7 - 10 Days'
            },
            img: 'assets/Wall pic.webp',
            actionText: 'Get Quote for Ceiling Designs'
        },
        'kitchen-guide': {
            tag: 'Modular Kitchen Guide',
            title: 'Ergonomic Modular Kitchens: Form & Function Combined',
            desc: `The kitchen is the heart of a home, and layout ergonomics are paramount. Our modular kitchens follow the absolute golden work triangle rule—positioning the sink, hob, and refrigerator in an efficient triangular layout.

We use water-resistant boiling-water-proof (BWP) marine plywood to guard against moisture, combined with acrylic or anti-fingerprint laminates that are extremely easy to wipe clean.

Smart hardware like corner carousel baskets, tandem drawer runners, and overhead hydraulic lift cabinets ensure every cubic inch of storage space is efficiently utilized.`,
            specs: {
                'Core Board Material': 'BWP Marine Plywood (IS 710 grade)',
                'External Finish': 'European Gloss Acrylic & Matte Laminates',
                'Hardware Brands': 'Hettich / Blum Soft-Close Runners',
                'Countertop': 'High-density Quartz (15mm thickness)'
            },
            img: 'assets/modular Kitchen.webp',
            actionText: 'Plan My Modular Kitchen'
        },
        'bedroom-guide': {
            tag: 'Bedroom Design Guide',
            title: 'Quiet Luxury: Styling a Serene & Cozy Bedroom Haven',
            desc: `A luxury bedroom should be a sensory retreat. The design revolves around combining soft textures, balanced symmetrical geometries, and warm ambient lighting.

Our signature bedroom layouts incorporate a floor-to-ceiling upholstered suede headboard panel, flanked by sleek warm oak panels and floating side tables that save valuable floor space.

Storage is resolved using custom wardrobes featuring floor-to-ceiling profile glass doors, internal sensor-based LED hanging rods, and custom organizer drawers.`,
            specs: {
                'Wardrobe Frame': 'HDMR (High Density Moisture Resistant) Board',
                'Shutters': 'Tinted Profile Glass with Black Metal Frames',
                'Headboard Fabric': 'Premium High-rub Count Velvet/Suede',
                'Side Tables': 'Floating drawer units with PU gloss tops'
            },
            img: 'assets/Bedroom.webp',
            actionText: 'Consult on Bedroom Designs'
        },
        'living-guide': {
            tag: 'Living Room Guide',
            title: 'Modern Open-Concept Living Rooms: Layout Ideas',
            desc: `Modern living room design focuses on fluid navigation and spatial zoning. Open-plan layouts need a focal anchor—achieved via a gorgeous floating TV console backed by book-matched Italian marble slabs or vertical fluted charcoal panels.

We design custom seating configurations that maximize conversation loops, complemented by large metal frame partition screens that separate the foyer entrance from the active living room without blocking natural light.`,
            specs: {
                'TV Accent Wall': 'Book-Matched Carrara Quartz / Veneer Panels',
                'Foyer Partition': 'Mild Steel frame with Gold PVD coating & fluted glass',
                'Flooring Accent': 'Premium Italian marble polish finish',
                'Ceiling Detailing': 'Hidden acoustic gypsum channel strips'
            },
            img: 'assets/Living Room.webp',
            actionText: 'Customize My Living Room'
        },
        'pooja-guide': {
            tag: 'Pooja Mandir Guide',
            title: 'Bespoke Pooja Rooms: Blending Spiritual Calm with Modern Decor',
            desc: `Designing a modern pooja room requires balancing traditional Vastu principles with modern spatial constraints.

For compact apartments, we design dedicated corner pooja mandirs featuring intricate CNC wooden jaali shutters, backlit white marble plates with leaf contours, and dedicated storage pull-outs for incense, books, and prayer essentials. The use of rich mahogany or teak wood adds traditional gravity to the modern shape.`,
            specs: {
                'Wood Quality': 'First Grade Teakwood & MDF Jaali work',
                'Backlit Board': 'Translucent Onyx Marble or Acrylic Sheets',
                'Accessories': 'Brass hanging bells & velvet-lined drawer mats',
                'Lighting': 'Warm yellow integrated backlight & spot beam'
            },
            img: 'assets/Pooja Unit.webp',
            actionText: 'Design Custom Pooja Unit'
        },
        'dining-guide': {
            tag: 'Dining Room Guide',
            title: 'Setting the Mood: Elegant Dining Spaces for Intimate Feasts',
            desc: `Dining rooms are social hubs where aesthetic elements dictate the ambient mood. We design cohesive dining spaces using statement contemporary pendant lights suspended over custom wooden or stone tables.

A custom-built crockery credenza console with internal lighting provides storage for luxury glassware, while adjacent walls are finished with subtle mouldings or textured linen wallpaper to frame the space.`,
            specs: {
                'Dining Table Top': 'Solid Oak Wood or Calcutta Quartzite',
                'Console Cabinets': 'Tinted glass cabinets with internal warm strip LEDs',
                'Wall Detailing': 'Classical PU mouldings & linen wallpapers',
                'Pendant Lighting': 'Modern brass finished multi-head fixtures'
            },
            img: 'assets/Dinning.webp',
            actionText: 'Design Dining & Crockery Units'
        }
    };

    // Open Modal Function
    const openModal = (data) => {
        modalActiveImg.src = data.img;
        modalActiveImg.alt = data.title;
        modalTag.textContent = data.tag;
        modalTitle.textContent = data.title;
        modalDesc.innerHTML = data.desc.replace(/\n\n/g, '<br><br>');
        
        // Build Specs List
        modalSpecsList.innerHTML = '';
        if (data.specs && Object.keys(data.specs).length > 0) {
            modalSpecsBox.style.display = 'block';
            for (const [key, val] of Object.entries(data.specs)) {
                const li = document.createElement('li');
                li.innerHTML = `<strong>${key}</strong> <span>${val}</span>`;
                modalSpecsList.appendChild(li);
            }
        } else {
            modalSpecsBox.style.display = 'none';
        }

        // Action button updating
        modalActionBtn.textContent = data.actionText || 'Inquire About This Look';

        // Show Modal
        detailsModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scrolling
    };

    // Close Modal Function
    const closeModal = () => {
        detailsModal.classList.remove('active');
        document.body.style.overflow = ''; // Unlock scrolling
        // Pause active players inside modal if any (not needed currently since it's just image)
    };

    // Event Listeners for Modal opening
    // A: Gallery Item click
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const title = item.getAttribute('data-title');
            const category = item.getAttribute('data-category');
            const desc = item.getAttribute('data-desc');
            const materials = item.getAttribute('data-materials');
            const img = item.getAttribute('data-img');

            // Formulate specs
            const specs = {};
            if (materials) {
                const parts = materials.split(', ');
                parts.forEach(part => {
                    const splitVal = part.split(' and ');
                    if (splitVal.length > 1) {
                        specs['Hardware/Finish'] = splitVal[1];
                        specs['Primary Material'] = splitVal[0];
                    } else {
                        specs['Details'] = part;
                    }
                });
                specs['Quality Check'] = '148 Parameters Passed';
            }

            openModal({
                tag: category.toUpperCase() + ' DESIGN DETAIL',
                title: title,
                desc: desc,
                specs: specs,
                img: img,
                actionText: 'Get Quote for This Look'
            });
        });
    });

    // B: Magazine Card Read triggers
    document.querySelectorAll('.modal-trigger').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const guideKey = trigger.getAttribute('data-detail');
            if (editorialGuides[guideKey]) {
                openModal(editorialGuides[guideKey]);
            }
        });
    });

    // Close modal triggers
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Modal action click handler (Scroll to form and prefill requirement)
    modalActionBtn.addEventListener('click', () => {
        closeModal();
        const contactSection = document.getElementById('consultation');
        contactSection.scrollIntoView({ behavior: 'smooth' });

        // Prefill message
        const formMessage = document.getElementById('formMessage');
        const designInterest = modalTitle.textContent;
        formMessage.value = `I am interested in customizing my home space with the design styled after "${designInterest}". Please provide a quotation and design layout advice.`;
        formMessage.focus();
    });


    // ==========================================
    // 8. INTERACTIVE BUDGET ESTIMATOR
    // ==========================================
    const estimatedPrice = document.getElementById('estimatedPrice');
    const bhkSizeContainer = document.getElementById('bhkSizeContainer');
    
    // Multipliers & Base Values
    let activeScopeMultiplier = 1; // Default: Full Home
    let activeBhkBase = 750000;    // Default: 2 BHK
    let activeTierFactor = 1.4;    // Default: Premium (Acrylic)

    const updateEstimate = () => {
        let finalBase = activeBhkBase;
        
        // If Scope is not Full Home, BHK doesn't scale normally.
        // E.g., Only Kitchen has a fixed base of ₹2,20,000, Living Room ₹1,80,000.
        if (activeScopeMultiplier === 0.4) {
            // Only Kitchen
            finalBase = 240000;
        } else if (activeScopeMultiplier === 0.3) {
            // Only Living Room
            finalBase = 200000;
        }

        const calculatedVal = finalBase * (activeScopeMultiplier === 1 ? 1 : 1) * activeTierFactor;
        
        // Calculate lower and upper ranges
        const lowerRange = Math.round(calculatedVal * 0.95 / 10000) * 10000;
        const upperRange = Math.round(calculatedVal * 1.12 / 10000) * 10000;

        // Format in Lakhs / Indian numbering
        const formatRupees = (num) => {
            return new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR',
                maximumFractionDigits: 0
            }).format(num);
        };

        estimatedPrice.textContent = `${formatRupees(lowerRange)} - ${formatRupees(upperRange)}`;
    };

    // Event Handlers for Estimator options
    // A: Scope Selection
    document.querySelectorAll('#estimatorScope .est-opt').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('#estimatorScope .est-opt').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            activeScopeMultiplier = parseFloat(opt.getAttribute('data-multiplier'));

            // Toggle BHK configuration visibility
            if (activeScopeMultiplier !== 1) {
                bhkSizeContainer.style.opacity = '0.3';
                bhkSizeContainer.style.pointerEvents = 'none';
            } else {
                bhkSizeContainer.style.opacity = '1';
                bhkSizeContainer.style.pointerEvents = 'all';
            }
            updateEstimate();
        });
    });

    // B: BHK Selection
    document.querySelectorAll('#estimatorBhk .est-opt').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('#estimatorBhk .est-opt').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            activeBhkBase = parseFloat(opt.getAttribute('data-base'));
            updateEstimate();
        });
    });

    // C: Quality Tier Selection
    document.querySelectorAll('#estimatorTier .est-opt').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('#estimatorTier .est-opt').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            activeTierFactor = parseFloat(opt.getAttribute('data-factor'));
            updateEstimate();
        });
    });

    // Run initial estimate
    updateEstimate();


    // ==========================================
    // 9. FORM SUBMISSION WIZARD
    // ==========================================
    const consultationForm = document.getElementById('consultationForm');
    const formSuccessCard = document.getElementById('formSuccessCard');
    const submitBtn = document.getElementById('submitBtn');
    const resetFormBtn = document.getElementById('resetFormBtn');

    consultationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show loading state
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `Scheduling Call <i class="fa-solid fa-spinner fa-spin"></i>`;

        // Gather data
        const userName = document.getElementById('formName').value;
        const userEmail = document.getElementById('formEmail').value;
        const userPhone = document.getElementById('formPhone').value;
        const userCity = document.getElementById('formCity').value;
        const userTimeline = document.getElementById('formTimeline').value;
        const userMessage = document.getElementById('formMessage').value || 'No requirements specified';
        const finalEstPrice = estimatedPrice.textContent;

        // Simulate network delay
        setTimeout(() => {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;

            // Populate Success Card
            document.getElementById('successUserName').textContent = userName;
            document.getElementById('successUserPrice').textContent = finalEstPrice;
            document.getElementById('successUserCity').textContent = userCity;

            // Trigger active success state
            formSuccessCard.classList.add('active');

            // Format mailto link to redirect consultation request directly to user email
            const subject = encodeURIComponent(`New Design Consultation Request - ${userName}`);
            const body = encodeURIComponent(`Hello Indoorspace Interiors Team,\n\nI would like to request a free design consultation. Below are my project details:\n\n- Full Name: ${userName}\n- Contact Phone: ${userPhone}\n- Email: ${userEmail}\n- Studio/City Location: ${userCity}\n- Possession Timeline: ${userTimeline}\n- Calculated Budget Estimate: ${finalEstPrice}\n- Project Details: ${userMessage}\n\nPlease reach out to confirm my showroom walkthrough.\n\nWarm regards,\n${userName}`);
            
            const mailtoUrl = `mailto:indoor.space@yahoo.com?subject=${subject}&body=${body}`;
            
            // Redirect to trigger mail program
            window.location.href = mailtoUrl;
        }, 1500);
    });

    resetFormBtn.addEventListener('click', () => {
        // Reset form inputs
        consultationForm.reset();
        // Hide success card
        formSuccessCard.classList.remove('active');
        // Reset budget estimates
        document.querySelector('#estimatorScope .est-opt[data-multiplier="1"]').click();
        document.querySelector('#estimatorBhk .est-opt[data-base="750000"]').click();
        document.querySelector('#estimatorTier .est-opt[data-factor="1.4"]').click();
        updateEstimate();
    });

});
