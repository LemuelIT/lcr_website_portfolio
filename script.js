/**
 * Lemuel C. Reyes Portfolio - Clean Modern UI Script
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. GSAP Scroll Animations
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        // Simple Fade-Up Animation for elements with .fade-up class
        // We use batching to stagger elements that appear together
        gsap.set(".fade-up", { y: 30, opacity: 0, autoAlpha: 0 });

        ScrollTrigger.batch(".fade-up", {
            onEnter: batch => gsap.to(batch, {
                autoAlpha: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
                overwrite: true
            }),
            once: true // Only animate once
        });

        // 3D Fade-to-Back Scroll Parallax for Hero Section content
        gsap.to("#home .content", {
            scrollTrigger: {
                trigger: "#home",
                start: "top top",
                end: "bottom top",
                scrub: true
            },
            scale: 0.82,
            opacity: 0,
            y: -80,
            ease: "power1.inOut"
        });

        // Active Link Observer via GSAP ScrollTrigger
        const sections = gsap.utils.toArray(".scene");
        const navLinks = document.querySelectorAll(".nav-link");

        sections.forEach(sec => {
            ScrollTrigger.create({
                trigger: sec,
                start: "top center",
                end: "bottom center",
                onToggle: self => {
                    if (self.isActive) {
                        const id = sec.getAttribute("id");
                        navLinks.forEach(link => {
                            link.classList.remove("active");
                            if (link.getAttribute("href") === `#${id}`) {
                                link.classList.add("active");
                            }
                        });
                    }
                }
            });
        });

    } else {
        console.error("GSAP or ScrollTrigger not loaded.");
    }

    // 2. Interactive Cursor Glow
    const cursorGlow = document.getElementById("cursor-glow");
    if (cursorGlow) {
        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;

        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animateGlow = () => {
            glowX += (mouseX - glowX) * 0.15;
            glowY += (mouseY - glowY) * 0.15;

            cursorGlow.style.transform = `translate(calc(${glowX}px - 50%), calc(${glowY}px - 50%))`;
            requestAnimationFrame(animateGlow);
        };

        cursorGlow.style.top = '0px';
        cursorGlow.style.left = '0px';

        animateGlow();
    }

    // 3. Navigation Header Styling & Mobile Toggle
    const header = document.querySelector(".header");
    const navMenu = document.getElementById("nav-menu");
    const navToggle = document.getElementById("nav-toggle");
    const navBackdrop = document.getElementById("nav-backdrop");
    const navLinksList = document.querySelectorAll(".nav-link");

    const handleHeaderScroll = () => {
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }
    };
    window.addEventListener("scroll", handleHeaderScroll);
    handleHeaderScroll();

    const closeNavDrawer = () => {
        if (navMenu) navMenu.classList.remove("open");
        if (navToggle) navToggle.classList.remove("open");
        if (navBackdrop) navBackdrop.classList.remove("open");
        document.body.style.overflow = "";
    };

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");
            navToggle.classList.toggle("open");
            if (navBackdrop) navBackdrop.classList.toggle("open", isOpen);
            document.body.style.overflow = isOpen ? "hidden" : "";
        });

        if (navBackdrop) {
            navBackdrop.addEventListener("click", closeNavDrawer);
        }

        navLinksList.forEach(link => {
            link.addEventListener("click", closeNavDrawer);
        });
    }

    // 4. Copy Email to Clipboard Feature
    const copyEmailBtn = document.getElementById("copy-email-btn");
    const emailAddress = document.getElementById("email-address");
    const copyIcon = document.getElementById("copy-icon");
    const toast = document.getElementById("toast");

    if (copyEmailBtn && emailAddress && toast) {
        copyEmailBtn.addEventListener("click", () => {
            const emailText = emailAddress.textContent.trim();

            navigator.clipboard.writeText(emailText).then(() => {
                if (copyIcon) {
                    copyIcon.className = "fa-solid fa-check";
                }

                toast.classList.add("show");

                setTimeout(() => {
                    toast.classList.remove("show");
                    if (copyIcon) {
                        copyIcon.className = "fa-regular fa-copy";
                    }
                }, 3000);
            }).catch(err => {
                console.error("Failed to copy text: ", err);
            });
        });
    }
    // 5. Skills "See All" Modal Feature
    const skillsData = {
        stacks: {
            title: "Stacks & Frameworks",
            items: [
                { name: "Flutter", icon: "fa-brands fa-flutter", color: "#38bdf8" },
                { name: "Dart", icon: "fa-solid fa-terminal", color: "#0284c7" },
                { name: "Firebase", icon: "fa-solid fa-fire", color: "#f59e0b" },
                { name: "HTML5", icon: "fa-brands fa-html5", color: "#ea580c" },
                { name: "CSS3", icon: "fa-brands fa-css3-alt", color: "#2563eb" },
                { name: "JavaScript", icon: "fa-brands fa-js", color: "#eab308" },
                { name: "MySQL", icon: "fa-solid fa-database", color: "#00758f" },
                { name: "Git & GitHub", icon: "fa-brands fa-github", color: "#a855f7" }
            ]
        },
        multimedia: {
            title: "Multimedia, Tools & Design",
            items: [
                { name: "UI/UX Design", icon: "fa-solid fa-compass-drafting", color: "#ec4899" },
                { name: "Figma", icon: "fa-brands fa-figma", color: "#a259ff" },
                { name: "Photoshop", icon: "fa-solid fa-image", color: "#31a8ff" },
                { name: "Illustrator", icon: "fa-solid fa-pen-nib", color: "#ff9a00" },
                { name: "Premiere Pro", icon: "fa-solid fa-film", color: "#ea4c89" },
                { name: "Canva", icon: "fa-solid fa-wand-magic-sparkles", color: "#00c4cc" },
                { name: "Graphic Design", icon: "fa-solid fa-swatchbook", color: "#f43f5e" }
            ]
        },
        additional: {
            title: "Additional Skills",
            items: [
                { name: "Software Testing & QA", icon: "fa-solid fa-vial-circle-check", color: "#10b981" },
                { name: "Technical Documentation", icon: "fa-solid fa-file-code", color: "#6366f1" },
                { name: "Database Management", icon: "fa-solid fa-server", color: "#14b8a6" },
                { name: "Troubleshooting", icon: "fa-solid fa-screwdriver-wrench", color: "#f97316" },
                { name: "Agile Workflow", icon: "fa-solid fa-diagram-project", color: "#8b5cf6" },
                { name: "Responsive Design", icon: "fa-solid fa-display", color: "#3b82f6" }
            ]
        }
    };

    const modal = document.getElementById("skills-modal");
    const modalOverlay = document.getElementById("skills-modal-overlay");
    const modalTitle = document.getElementById("skills-modal-title");
    const modalBody = document.getElementById("skills-modal-body");
    const modalClose = document.getElementById("skills-modal-close");
    const seeAllBtns = document.querySelectorAll(".see-all-btn");

    const openModal = (categoryKey) => {
        const data = skillsData[categoryKey];
        if (!data || !modal) return;

        modalTitle.textContent = data.title;
        modalBody.innerHTML = `
            <div class="skills-modal-grid">
                ${data.items.map(item => `
                    <div class="skill-card glass-card">
                        <i class="${item.icon}" style="color: ${item.color};"></i>
                        <span>${item.name}</span>
                    </div>
                `).join('')}
            </div>
        `;

        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
        if (modal) {
            modal.classList.remove("active");
            document.body.style.overflow = "";
        }
    };

    seeAllBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const cat = btn.getAttribute("data-category");
            openModal(cat);
        });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalOverlay) modalOverlay.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && modal.classList.contains("active")) {
            closeModal();
        }
    });

    // 6. True Infinite 360° Auto-Scroll & Manual Drag/Swipe Carousel
    const marqueeContainers = document.querySelectorAll(".marquee-container");

    marqueeContainers.forEach(container => {
        const track = container.querySelector(".marquee-track");
        if (!track) return;

        const isRight = track.classList.contains("marquee-right");
        const speed = 0.55;
        let isHovered = false;
        let isDragging = false;
        let startX = 0;
        let startScrollLeft = 0;

        const getOneSetWidth = () => track.scrollWidth / 4;

        const initCenter = () => {
            const oneSet = getOneSetWidth();
            if (oneSet > 0) {
                container.scrollLeft = oneSet * 1.5;
            }
        };

        setTimeout(initCenter, 100);
        window.addEventListener("resize", initCenter);

        function animate() {
            const oneSet = getOneSetWidth();

            if (oneSet > 0) {
                if (!isHovered && !isDragging) {
                    if (isRight) {
                        container.scrollLeft -= speed;
                    } else {
                        container.scrollLeft += speed;
                    }
                }

                if (container.scrollLeft >= oneSet * 2) {
                    container.scrollLeft -= oneSet;
                } else if (container.scrollLeft <= oneSet * 0.5) {
                    container.scrollLeft += oneSet;
                }
            }

            requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);

        container.addEventListener("mouseenter", () => { isHovered = true; });
        container.addEventListener("mouseleave", () => { isHovered = false; isDragging = false; });

        container.addEventListener("mousedown", (e) => {
            isDragging = true;
            startX = e.pageX - container.offsetLeft;
            startScrollLeft = container.scrollLeft;
        });

        window.addEventListener("mouseup", () => { isDragging = false; });

        container.addEventListener("mousemove", (e) => {
            if (!isDragging) return;
            e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            const walk = (x - startX) * 1.5;
            container.scrollLeft = startScrollLeft - walk;

            const oneSet = getOneSetWidth();
            if (oneSet > 0) {
                if (container.scrollLeft >= oneSet * 2) {
                    container.scrollLeft -= oneSet;
                    startX = e.pageX - container.offsetLeft;
                    startScrollLeft = container.scrollLeft;
                } else if (container.scrollLeft <= oneSet * 0.5) {
                    container.scrollLeft += oneSet;
                    startX = e.pageX - container.offsetLeft;
                    startScrollLeft = container.scrollLeft;
                }
            }
        });

        container.addEventListener("touchstart", () => { isHovered = true; }, { passive: true });
        container.addEventListener("touchend", () => { isHovered = false; }, { passive: true });

        container.addEventListener("scroll", () => {
            const oneSet = getOneSetWidth();
            if (oneSet > 0) {
                if (container.scrollLeft >= oneSet * 2) {
                    container.scrollLeft -= oneSet;
                } else if (container.scrollLeft <= oneSet * 0.5) {
                    container.scrollLeft += oneSet;
                }
            }
        }, { passive: true });
    });

    // 7. System Projects Filter Controller
    const projectsFilterBar = document.querySelector(".projects-filter-bar");
    if (projectsFilterBar) {
        const filterTabs = document.querySelectorAll(".filter-tab");
        const showcaseCards = document.querySelectorAll(".project-showcase-card");

        const applyProjectFilter = (filterValue) => {
            showcaseCards.forEach((card) => {
                const cardCat = card.getAttribute("data-category");
                if (filterValue === "all" || cardCat === filterValue) {
                    card.style.display = "flex";
                    card.style.opacity = "1";
                    card.style.transform = "translateY(0)";
                } else {
                    card.style.display = "none";
                }
            });
        };

        filterTabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                filterTabs.forEach((t) => t.classList.remove("active"));
                tab.classList.add("active");

                const filterValue = tab.getAttribute("data-filter");
                applyProjectFilter(filterValue);
            });
        });

        // Initial filter run on page load
        const activeTab = document.querySelector(".filter-tab.active");
        if (activeTab) {
            applyProjectFilter(activeTab.getAttribute("data-filter"));
        }
    }

    // 8. View All Projects Navigation Handler
    const viewAllBtn = document.getElementById("view-all-projects-btn");
    if (viewAllBtn) {
        viewAllBtn.addEventListener("click", (e) => {
            e.preventDefault();
            window.location.href = "projects.html";
        });
    }

    // 9. Card Slideshow Controller (UI/UX Designs Showcase)
    const initCardSlideshows = () => {
        const slideshows = document.querySelectorAll(".slideshow-container");
        slideshows.forEach(container => {
            const slides = container.querySelectorAll(".slide");
            const dots = container.querySelectorAll(".dot");
            const prevBtn = container.querySelector(".slide-prev");
            const nextBtn = container.querySelector(".slide-next");
            
            if (slides.length === 0) return;
            
            let currentIndex = 0;
            
            const showSlide = (index) => {
                if (index >= slides.length) currentIndex = 0;
                else if (index < 0) currentIndex = slides.length - 1;
                else currentIndex = index;
                
                slides.forEach((slide, i) => {
                    slide.classList.toggle("active", i === currentIndex);
                });
                
                dots.forEach((dot, i) => {
                    dot.classList.toggle("active", i === currentIndex);
                });
            };
            
            if (prevBtn) {
                prevBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    showSlide(currentIndex - 1);
                });
            }
            
            if (nextBtn) {
                nextBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    showSlide(currentIndex + 1);
                });
            }
            
            dots.forEach((dot, index) => {
                dot.addEventListener("click", (e) => {
                    e.stopPropagation();
                    showSlide(index);
                });
            });
            
            // Auto advance slides every 5 seconds
            let timer = setInterval(() => showSlide(currentIndex + 1), 5000);
            
            // Pause auto rotation on hover
            container.addEventListener("mouseenter", () => clearInterval(timer));
            container.addEventListener("mouseleave", () => {
                timer = setInterval(() => showSlide(currentIndex + 1), 5000);
            });
        });
    };
    initCardSlideshows();

    // 10. Lightbox Modal Controller (Designs & Cinematic Videos Popup)
    const initLightboxModal = () => {
        const modal = document.getElementById("portfolio-lightbox-modal");
        if (!modal) return;

        const modalBody = modal.querySelector(".lightbox-body");
        const closeBtn = modal.querySelector(".lightbox-close-btn");
        const overlay = modal.querySelector(".lightbox-overlay");

        const videoData = {
            "8Vbzzq9I0CQ": {
                title: "PAGTINGIN — Music Video",
                desc1: "A college music video project created as part of our production course.",
                rolesIntro: "I was responsible for multiple parts of the production, including:",
                roles: [
                    "Direction",
                    "Scriptwriting",
                    "Videography",
                    "Video Editing"
                ],
                desc2: "This project gave me hands-on experience in visual storytelling, directing, cinematography, and post-production.",
                youtubeUrl: "https://youtu.be/8Vbzzq9I0CQ?si=nbIVxVxd_NWQiK2X"
            },
            "YvIVG9F0iT8": {
                title: "JCA — Watchman Arise",
                desc1: "I was commissioned to edit the provided raw materials and shape them into a music video-style presentation synchronized with the selected music.",
                rolesIntro: "My Role:",
                roles: [
                    "Video Editor",
                    "Visual Compilation & Sequencing",
                    "Music Synchronization"
                ],
                client: "J.C.S.G.O Christian Academy (JCA)",
                music: "“Watchman Arise, Malanangin, Magbantay” — JCSGO",
                youtubeUrl: "https://youtu.be/YvIVG9F0iT8"
            },
            "1C2w3ptVZuU": {
                title: "Zeus Apparel — Retail Store Design",
                desc1: "The project includes the planning and layout of the apparel store, three clothing display models, and a 3D walkthrough showcasing the final design.",
                rolesIntro: "My Roles",
                roles: [
                    "Floor Plan Design",
                    "3D Modeling & Store Design",
                    "Interior Layout & Visualization",
                    "Walkthrough Video Editing"
                ],
                project: "Zeus Apparel — Apparel Retail Store Design",
                software: "SketchUp",
                youtubeUrl: "https://youtu.be/1C2w3ptVZuU"
            }
        };

        const openLightbox = (type, source, altText = "") => {
            modalBody.innerHTML = "";
            
            if (type === "image") {
                const imgContainer = document.createElement("div");
                imgContainer.className = "lightbox-image-container";
                imgContainer.innerHTML = `<img src="${source}" alt="${altText}" />`;
                modalBody.appendChild(imgContainer);
            } else if (type === "video") {
                const embedUrl = source.includes("?") 
                    ? `${source}&autoplay=1&vq=hd1080&hd=1&rel=0` 
                    : `${source}?autoplay=1&vq=hd1080&hd=1&rel=0`;
                
                let matchedVideo = null;
                for (const [key, data] of Object.entries(videoData)) {
                    if (source.includes(key)) {
                        matchedVideo = data;
                        break;
                    }
                }

                let infoHtml = "";
                if (matchedVideo) {
                    let rolesHtml = "";
                    if (matchedVideo.roles && matchedVideo.roles.length > 0) {
                        rolesHtml = `
                            <div class="video-modal-section">
                                <p class="video-modal-subtitle">${matchedVideo.rolesIntro}</p>
                                <ul class="video-modal-list">
                                    ${matchedVideo.roles.map(r => `<li>${r}</li>`).join("")}
                                </ul>
                            </div>
                        `;
                    }
                    
                    let metaHtml = "";
                    if (matchedVideo.project || matchedVideo.client || matchedVideo.software || matchedVideo.music) {
                        metaHtml = `
                            <div class="video-modal-meta">
                                ${matchedVideo.project ? `<p><strong>Project:</strong> ${matchedVideo.project}</p>` : ""}
                                ${matchedVideo.client ? `<p><strong>Client:</strong> ${matchedVideo.client}</p>` : ""}
                                ${matchedVideo.software ? `<p><strong>Software:</strong> ${matchedVideo.software}</p>` : ""}
                                ${matchedVideo.music ? `<p><strong>Music:</strong> ${matchedVideo.music}</p>` : ""}
                            </div>
                        `;
                    }
                    
                    infoHtml = `
                        <div class="lightbox-video-info">
                            <h3 class="video-modal-title">${matchedVideo.title}</h3>
                            ${matchedVideo.desc1 ? `<p class="video-modal-desc">${matchedVideo.desc1}</p>` : ""}
                            ${rolesHtml}
                            ${matchedVideo.desc2 ? `<p class="video-modal-desc">${matchedVideo.desc2}</p>` : ""}
                            ${metaHtml}
                            ${matchedVideo.youtubeUrl ? `
                                <a href="${matchedVideo.youtubeUrl}" target="_blank" class="view-project-link" style="margin-top: 10px;">
                                    <span>Watch on YouTube</span> <i class="fa-brands fa-youtube"></i>
                                </a>
                            ` : ""}
                        </div>
                    `;
                }

                const videoWrapper = document.createElement("div");
                videoWrapper.className = "lightbox-video-wrapper";
                videoWrapper.innerHTML = `
                    <div class="lightbox-video-container">
                        <iframe src="${embedUrl}" title="YouTube video player" frameborder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                allowfullscreen></iframe>
                    </div>
                    ${infoHtml}
                `;
                modalBody.appendChild(videoWrapper);
            }

            modal.classList.add("active");
            document.body.style.overflow = "hidden";
        };

        const closeLightbox = () => {
            modal.classList.remove("active");
            document.body.style.overflow = "";
            setTimeout(() => {
                modalBody.innerHTML = "";
            }, 300);
        };

        if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
        if (overlay) overlay.addEventListener("click", closeLightbox);
        window.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && modal.classList.contains("active")) {
                closeLightbox();
            }
        });

        // Trigger binding for video card covers and watch links (works on both home and subpage)
        const videoCards = document.querySelectorAll(".project-showcase-card.video-card");
        videoCards.forEach(card => {
            const cover = card.querySelector(".project-card-video-cover");
            const link = card.querySelector(".view-project-link");
            
            const handleVideoOpen = (e) => {
                e.preventDefault();
                const videoUrl = cover ? cover.getAttribute("data-video-url") : "";
                if (videoUrl) openLightbox("video", videoUrl);
            };

            if (cover) cover.addEventListener("click", handleVideoOpen);
            if (link) link.addEventListener("click", handleVideoOpen);
        });
    };
    initLightboxModal();

    // 11. Project Detail Modal Feature (Unified for Software & Designs)
    const initProjectDetailModal = () => {
        const modal = document.getElementById("project-detail-modal");
        if (!modal) return;

        const overlay = modal.querySelector(".project-detail-overlay");
        const closeBtn = modal.querySelector(".project-detail-close");
        const prevBtn = modal.querySelector(".project-detail-prev");
        const nextBtn = modal.querySelector(".project-detail-next");
        const modalImg = document.getElementById("project-detail-img");
        const modalTitle = document.getElementById("project-detail-title");
        const modalDesc = document.getElementById("project-detail-desc");
        const modalTags = document.getElementById("project-detail-tags");
        const modalLink = document.getElementById("project-detail-link");

        let slideshowImages = [];
        let currentSlideshowIndex = 0;
        let slideshowTimer = null;

        const startSlideshowTimer = () => {
            clearInterval(slideshowTimer);
            slideshowTimer = setInterval(() => {
                navigateSlideshow(1);
            }, 5000);
        };

        const navigateSlideshow = (direction) => {
            if (slideshowImages.length === 0) return;
            let newIndex = currentSlideshowIndex + direction;
            if (newIndex >= slideshowImages.length) newIndex = 0;
            else if (newIndex < 0) newIndex = slideshowImages.length - 1;

            currentSlideshowIndex = newIndex;
            const activeSlide = slideshowImages[currentSlideshowIndex];
            modalImg.src = activeSlide.src;
            modalImg.alt = activeSlide.alt;
            modalDesc.textContent = activeSlide.title || "";
            
            if (activeSlide.src) {
                modalLink.setAttribute("href", activeSlide.src);
                modalLink.innerHTML = '<span>Open Full Image</span> <i class="fa-solid fa-arrow-up-right-from-square"></i>';
                modalLink.style.display = "inline-flex";
            }
            
            startSlideshowTimer();
        };

        const openSlideshowModal = (slides, initialIndex, titleText, techTagsHtml) => {
            slideshowImages = slides;
            currentSlideshowIndex = initialIndex;
            modal.classList.add("has-slideshow");

            modalTitle.textContent = titleText;
            modalTags.innerHTML = techTagsHtml;

            const activeSlide = slideshowImages[currentSlideshowIndex];
            modalImg.src = activeSlide.src;
            modalImg.alt = activeSlide.alt;
            modalDesc.textContent = activeSlide.title || "";

            if (activeSlide.src) {
                modalLink.setAttribute("href", activeSlide.src);
                modalLink.innerHTML = '<span>Open Full Image</span> <i class="fa-solid fa-arrow-up-right-from-square"></i>';
                modalLink.style.display = "inline-flex";
            } else {
                modalLink.style.display = "none";
            }

            modal.classList.add("active");
            document.body.style.overflow = "hidden";
            startSlideshowTimer();
        };

        const openStaticModal = (title, desc, imgSrc, imgAlt, techTagsHtml, linkHref) => {
            modal.classList.remove("has-slideshow");
            slideshowImages = [];
            clearInterval(slideshowTimer);

            modalTitle.textContent = title;
            modalDesc.textContent = desc;
            modalImg.src = imgSrc;
            modalImg.alt = imgAlt;
            modalTags.innerHTML = techTagsHtml;
            
            if (linkHref && linkHref.trim() !== "" && linkHref !== "#") {
                modalLink.setAttribute("href", linkHref);
                if (linkHref.includes("github.com")) {
                    modalLink.innerHTML = '<span>View on GitHub</span> <i class="fa-brands fa-github"></i>';
                } else if (linkHref.includes(".png") || linkHref.includes(".jpg") || linkHref.includes(".webp") || linkHref.includes("assets")) {
                    modalLink.innerHTML = '<span>Open Full Image</span> <i class="fa-solid fa-arrow-up-right-from-square"></i>';
                } else {
                    modalLink.innerHTML = '<span>View Project</span> <i class="fa-solid fa-arrow-up-right-from-square"></i>';
                }
                modalLink.style.display = "inline-flex";
            } else {
                modalLink.style.display = "none";
            }

            modal.classList.add("active");
            document.body.style.overflow = "hidden";
        };

        const closeModal = () => {
            modal.classList.remove("active");
            modal.classList.remove("has-slideshow");
            clearInterval(slideshowTimer);
            slideshowImages = [];
            document.body.style.overflow = "";
            setTimeout(() => {
                modalImg.src = "";
            }, 300);
        };

        // Handle all non-video project showcase cards (both image clicks and footer link clicks)
        const showcaseCards = document.querySelectorAll(".project-showcase-card:not(.video-card)");
        showcaseCards.forEach(card => {
            const isSlideshow = card.querySelector(".slideshow-container");
            
            if (isSlideshow) {
                // UI/UX designs slideshow card
                const slideLinks = card.querySelectorAll(".slide a");
                slideLinks.forEach((link, index) => {
                    link.addEventListener("click", (e) => {
                        e.preventDefault();
                        const titleEl = card.querySelector(".project-card-title");
                        const tagsEl = card.querySelector(".project-tech-tags");
                        const allSlides = Array.from(card.querySelectorAll(".slide"));
                        const slidesData = allSlides.map(slide => {
                            const slideLink = slide.querySelector("a");
                            const slideImg = slide.querySelector("img");
                            const captionEl = slide.querySelector(".slide-caption");
                            return {
                                src: slideLink ? slideLink.getAttribute("href") : (slideImg ? slideImg.getAttribute("src") : ""),
                                alt: slideImg ? (slideImg.getAttribute("alt") || "Design Detail") : "Design Detail",
                                title: captionEl ? captionEl.textContent : (slideImg ? slideImg.getAttribute("alt") : "")
                            };
                        });

                        openSlideshowModal(
                            slidesData,
                            index,
                            titleEl ? titleEl.textContent : "UI & UX Designs",
                            tagsEl ? tagsEl.innerHTML : ""
                        );
                    });
                });
            } else {
                // Static software & design cards (Poster, GlowMax, PPJO, ReList)
                const cardImage = card.querySelector(".project-card-image");
                const cardLink = card.querySelector(".view-project-link");

                const handleCardOpen = (e) => {
                    e.preventDefault();
                    const titleEl = card.querySelector(".project-card-title");
                    const subtitleEl = card.querySelector(".project-card-subtitle");
                    const imgEl = card.querySelector(".project-card-image img");
                    const tagsEl = card.querySelector(".project-tech-tags");
                    const linkEl = card.querySelector(".view-project-link");
                    const originalHref = linkEl ? linkEl.getAttribute("href") : "";

                    openStaticModal(
                        titleEl ? titleEl.textContent : "",
                        subtitleEl ? subtitleEl.textContent : "",
                        imgEl ? imgEl.getAttribute("src") : "",
                        imgEl ? imgEl.getAttribute("alt") : "",
                        tagsEl ? tagsEl.innerHTML : "",
                        originalHref
                    );
                };

                if (cardImage) cardImage.addEventListener("click", handleCardOpen);
                if (cardLink) cardLink.addEventListener("click", handleCardOpen);
            }
        });

        if (prevBtn) {
            prevBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                navigateSlideshow(-1);
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                navigateSlideshow(1);
            });
        }

        const imageWrapper = modal.querySelector(".project-detail-image-wrapper");
        if (imageWrapper) {
            imageWrapper.addEventListener("mouseenter", () => {
                if (modal.classList.contains("has-slideshow")) {
                    clearInterval(slideshowTimer);
                }
            });
            imageWrapper.addEventListener("mouseleave", () => {
                if (modal.classList.contains("has-slideshow")) {
                    startSlideshowTimer();
                }
            });
        }

        closeBtn.addEventListener("click", closeModal);
        overlay.addEventListener("click", closeModal);
        
        document.addEventListener("keydown", (e) => {
            if (modal.classList.contains("active")) {
                if (e.key === "Escape") {
                    closeModal();
                } else if (modal.classList.contains("has-slideshow")) {
                    if (e.key === "ArrowLeft") {
                        navigateSlideshow(-1);
                    } else if (e.key === "ArrowRight") {
                        navigateSlideshow(1);
                    }
                }
            }
        });
    };
    initProjectDetailModal();
});