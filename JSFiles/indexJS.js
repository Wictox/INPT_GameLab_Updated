// Bootstrap Form Validation
(function () {
    'use strict'
    const forms = document.querySelectorAll('.needs-validation')
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
            }
            form.classList.add('was-validated')
        }, false)
    })
})()

// ================= jQuery Workshop Enhancements =================
$(document).ready(function () {

    // -----------------------------------------------------------------
    // 🔹 DOM Manipulation
    // -----------------------------------------------------------------

    // Dynamically add a new activity card to the "Activities" section
    $('#activities-content').append(`
        <div class="col-md-4 activity-card new-activity" style="display:none;">
            <div class="glass-card h-100 p-4">
                <i class="bi bi-controller display-4" style="color: #0ff;"></i>
                <h4 class="fw-bold mt-4">VR Development</h4>
                <p class="text-muted mt-3">Explore the fascinating world of Virtual Reality using Unity and Meta Quest.</p>
            </div>
        </div>
    `);
    $('.new-activity').fadeIn(1500);

    // Add delete buttons to team cards dynamically 
    // And remove a team member card when clicking a delete button (Except the leader!)
    $('#team .col-md-4').each(function (index) {
        var $card = $(this);
        var isLeader = (index === 0); // Chamsy Ismail is the 1st card (President/Leader)

        var $deleteBtn = $('<button class="btn btn-danger btn-sm mt-3 w-100 delete-member-btn"><i class="bi bi-trash"></i> Boot Member</button>');
        $card.find('.p-4').append($deleteBtn);

        if (isLeader) {
            $card.addClass('leader-card');
        }

        $deleteBtn.click(function (e) {
            e.stopPropagation(); // Prevent the container click event
            if ($card.hasClass('leader-card')) {
                alert("Action Denied! You cannot delete the Club Leader (Hassan Farsi equivalent). (^-^)");
            } else {
                $card.fadeOut(500, function () {
                    $(this).remove();
                    updateCardCounter();
                });
            }
        });
    });

    // Change all section titles' colors using one jQuery selector
    $('section h2').css('color', '#ff2a5f');

    // Append a "New" badge to the first competition card only
    $('#competitions .glass-card').first().find('h3').append(' <span class="badge bg-warning text-dark fs-6 ms-2 shadow-sm">NEW</span>');


    // -----------------------------------------------------------------
    // 🔹 Events
    // -----------------------------------------------------------------

    // Add hover animation to all cards (Bounce slightly on hover)
    $('.glass-card').hover(
        function () { $(this).stop().animate({ top: "-10px" }, 200, "linear"); }, // Added absolute top in CSS via class previously, now just using native Animate
        function () { $(this).stop().animate({ top: "0px" }, 200, "linear"); }
    ).css('position', 'relative'); // ensure relative for top movement

    // Display an alert when a team member card is clicked
    $('#team .glass-card').click(function () {
        var memberName = $(this).find('h4').text();
        alert("You clicked on team member: " + memberName + "!");
    });

    // Create a double-click event that enlarges a card
    $('.glass-card').dblclick(function () {
        $(this).toggleClass('enlarged-card');
        if ($(this).hasClass('enlarged-card')) {
            $(this).css({ transform: 'scale(1.1)', zIndex: 10 });
        } else {
            $(this).css({ transform: '', zIndex: '' }); // Clear inline style so hover works again
        }
        // Prevent text selection highlight on double click
        document.getSelection().removeAllRanges();
    });

    // Show a tooltip message when hovering over social icons
    $('footer a').hover(
        function () {
            $(this).css('position', 'relative');
            $(this).append('<span class="social-tooltip" style="position:absolute; bottom:30px; left:-10px; background:#fff; color:#000; padding:2px 6px; border-radius:4px; font-size:12px; white-space:nowrap;">Visit Profile</span>');
        },
        function () {
            $(this).find('.social-tooltip').remove();
        }
    );

    // Create a keyboard event that changes background color when pressing a key
    $(document).keypress(function (e) {
        if (e.key === 'b' || e.key === 'B') {
            $('body').css('background-image', 'none').animate({ backgroundColor: '#0f0c29' }, 500);
        }
    });


    // -----------------------------------------------------------------
    // 🔹 Animations
    // -----------------------------------------------------------------

    // Hide sections initially to fade them in later
    $('.py-5').css('opacity', 0);

    // Make sections fade in when they enter the viewport
    $(window).scroll(function () {
        $('.py-5').each(function () {
            var top_of_element = $(this).offset().top;
            var bottom_of_window = $(window).scrollTop() + $(window).height();
            if (bottom_of_window > top_of_element + 100) {
                $(this).animate({ 'opacity': '1' }, 1000);
            }
        });
    });

    // Create a sliding announcement banner
    setTimeout(function () {
        $('#announcement-banner').slideDown(800);
    }, 2000);
    $('#close-banner').click(function () {
        $('#announcement-banner').slideUp(500);
    });

    // Animate the hero text on page load
    $('#hero-title').hide().fadeIn(1500).animate({ letterSpacing: "+=3px" }, 800);

    // Create a progress bar that fills while scrolling
    $(window).scroll(function () {
        var winScroll = $(document).scrollTop();
        var height = $(document).height() - $(window).height();
        var scrolled = (winScroll / height) * 100;
        $('#scroll-progress').css('width', scrolled + '%');

        // Back to Top Button display logic
        if ($(this).scrollTop() > 300) {
            $('#backToTopBtn').fadeIn(300);
        } else {
            $('#backToTopBtn').fadeOut(300);
        }
    });

    // Back to Top Button click event
    $('#backToTopBtn').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 'fast');
        return false;
    });


    // -----------------------------------------------------------------
    // 🔹 Traversing
    // -----------------------------------------------------------------

    // When clicking a team member, highlight it and remove highlight from siblings
    $('#team .col-md-4').click(function () {
        $(this).find('.glass-card').addClass('highlight-card');
        $(this).siblings().find('.glass-card').removeClass('highlight-card');
    });

    // Select only the first and last activity cards and style them differently
    $('#activities-content > div').first().find('.glass-card').css('border-left', '5px solid #ff2a5f');
    $('#activities-content > div').last().find('.glass-card').css('border-right', '5px solid #8e2de2');

    // Find a specific element inside a card using .find() and modify it
    $('.glass-card').find('p.text-muted').css('font-style', 'italic');

    // Use .parent() to change the card background when a button inside it is clicked
    $('.glass-card form button[type="submit"]').click(function (e) {
        // e.preventDefault(); // allow normal form validation flow
        $(this).parent().parent().animate({ backgroundColor: 'rgba(255, 42, 95, 0.2)' }, 500);
    });

    // Count how many cards exist and display the number dynamically
    function updateCardCounter() {
        var count = $('.glass-card').length;
        if ($('#card-counter').length === 0) {
            $('body').append('<div id="card-counter" class="badge bg-dark border" style="position:fixed; bottom:20px; left:20px; z-index:9999; font-size:14px;">Total Cards: ' + count + '</div>');
        } else {
            $('#card-counter').text('Total Cards: ' + count);
        }
    }
    updateCardCounter();


    // -----------------------------------------------------------------
    // 🔹 Chaining Practice
    // -----------------------------------------------------------------

    // Use chaining to hide, change color, and fade in an element in one statement
    $('#hero-title').append('<span id="chained-badge" class="badge ms-3">Master</span>');
    $('#chained-badge').hide().css({ 'background-color': '#8e2de2', 'color': 'white' }).fadeIn(3000);

    // Animate and style a card using only one chained command
    $('#activities-content > div').eq(1).find('.glass-card')
        .css('border', '1px dashed #fff')
        .slideUp(1000)
        .slideDown(1000)
        .animate({ opacity: 0.8 }, 500);

    // Select all cards and apply multiple CSS changes using chaining
    // Note: Applying a subtle box shadow tweak dynamically using chaining to all .glass-card
    $('.glass-card').css('transition', 'all 0.4s ease').css('border-width', '2px');


    // -----------------------------------------------------------------
    // 🔹 Advanced Effects
    // -----------------------------------------------------------------

    // Implement a parallax scrolling effect
    $(window).scroll(function () {
        var scroll = $(this).scrollTop();
        $('.hero').css('background-position', 'center ' + (scroll * 0.4) + 'px');
    });

    // Build a typing animation for the hero text
    var typingText = "Devenez créateur au lieu de simple joueur. Apprenez le Game Dev, bâtissez vos univers et rejoignez l'élite à l'INPT.";
    var typeIndex = 0;
    var $heroLead = $('.hero .lead');
    $heroLead.text(''); // clear text initially

    function typeWriter() {
        if (typeIndex < typingText.length) {
            $heroLead.append(typingText.charAt(typeIndex));
            typeIndex++;
            setTimeout(typeWriter, 40);
        }
    }
    setTimeout(typeWriter, 1000); // Start typing after 1s

    // Create a modal popup that appears after 10 seconds
    setTimeout(function () {
        $('#custom-modal').fadeIn(500);
        $('.modal-box').css('transform', 'scale(1)');
    }, 10000);
    $('#close-modal').click(function () {
        $('#custom-modal').fadeOut(500);
    });

    // -----------------------------------------------------------------
    // 🔹 Smart Logic / Advanced Thinking
    // -----------------------------------------------------------------

    // Prevent scrolling and show a “lock overlay” after scrolling 300px
    var lockTriggered = false;
    $(window).scroll(function () {
        if (!lockTriggered && $(this).scrollTop() > 300) {
            lockTriggered = true;
            $('body').css('overflow', 'hidden'); // Lock scrolling
            $('#lock-overlay').fadeIn(500);
        }
    });

    // Implement a dark mode toggle using jQuery (we toggle .light-mode since default is dark)
    $('#darkModeToggle').click(function () {
        $('body').toggleClass('light-mode');
        var $icon = $(this).find('i');

        if ($('body').hasClass('light-mode')) {
            $icon.removeClass('bi-moon-fill').addClass('bi-sun-fill').css('color', '#000');
            $(this).removeClass('btn-outline-light').addClass('btn-outline-dark');
        } else {
            $icon.removeClass('bi-sun-fill').addClass('bi-moon-fill').css('color', '#fff');
            $(this).removeClass('btn-outline-dark').addClass('btn-outline-light');
        }
    });

    // -----------------------------------------------------------------
    // Note: Navbar scroll coloring and Back-To-Top display logic are handled
    // collectively above in the Animations / Event sections respectively.
    // -----------------------------------------------------------------

    // Hide/show activities button
    $('#toggleActivitiesBtn').click(function () {
        $('#activities-content').slideToggle(500);
        var icon = $(this).find('i');
        if (icon.hasClass('bi-eye-slash')) {
            icon.removeClass('bi-eye-slash').addClass('bi-eye');
        } else {
            icon.removeClass('bi-eye').addClass('bi-eye-slash');
        }
    });
});