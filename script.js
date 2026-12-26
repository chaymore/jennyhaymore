/* ═══════════════════════════════════════
   JENNY HAYMORE — HAYMORE HAPPY HOMES
   Site Scripts
   ═══════════════════════════════════════ */

// Navbar scroll effect
// (transparent with a large logo at the top, turquoise bar after scrolling)
const navbar = document.querySelector('.navbar');

function updateNavbar() {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Mobile menu toggle
function toggleMobileMenu(open) {
    const isOpen = navbar.classList.toggle('menu-open', open);
    document.querySelector('.hamburger').setAttribute('aria-expanded', isOpen);
}

// Close mobile menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        toggleMobileMenu(false);
    });
});

// Keep review copy and privacy-safe names consistent wherever the carousel appears.
const reviews = [
    // Google reviews, copied word for word
    ["Madi S.", "Jenny is an absolutely amazing realtor! As first time home buyers, she made the whole process easy to understand! Even though we experienced some unexpected hurdles out of our control, Jenny navigated them flawlessly, and made sure we ended up happy with the situation. Jenny handles every interaction with compassion and skill, I would absolutely recommend her to anyone! She is also connected with many fantastic professionals in related fields and provided helpful recommendations. Jenny is experienced, knowledgeable, and a fantastic realtor!"],
    ["Bri S.", "Jenny was incredible! She staged, cleaned, and was so helpful all around. Because of that, our house sold the first day! Best realtor!"],
    ["Chantelle W.", "We hired Jenny to sell our home and I would 100% recommend her. She went above and beyond to help us get our home sold. No detail was missed, she treated our home like it was her own. We had already left the state so Jenny helped us take care of all of the little things and arranged any home fixes we needed to accomplish. If you want a hands on realtor who treats you like family and will make you feel like your home is her top priority, then hire her. You won’t regret it."],
    ["Desiree B.", "From the moment we met Jenny, we knew we were in good hands. She came prepared with everything we should know (but didn’t) and walked with us through every step. Jenny simultaneously helped us sell our home and purchase our new home! From helping to repaint baseboards to scheduling viewings, she was the best partner we could have ever asked for. Her kindness and attention to detail ensured successful transactions for all parties involved. We are truly thankful for everything she did!"],
    ["Candice L.", "Jenny is FANTASTIC! I was an out of state buyer and she knew the area and found me the perfect home. She goes above and beyond for her clients. Jenny was reliable and prompt at getting back with me. The transaction was fast and easy and I will for sure be using her in the future!"],
    ["David K.", "Jenny was more than just a realtor. She walked us through every step of the way and never made us feel less than in any knowledge. She worked to get us the best deal and was transparent throughout the whole process. Dedicated to her craft and the people she helps, you get an amazing ally in a very competitive market. We’re very grateful she worked with us and got everything we asked for!"],
    ["Neeti K.", "Jenny working with you was such a wonderful experience, and we are truly grateful for everything you did for us. Your patience, kindness, dedication, and genuine care made us feel comfortable and confident throughout the entire process. You were always available, answered every question, guided us through every step, and went above and beyond what we could have ever expected.\n\nWhat really makes her special is that she don't just treat people like clients; she make them feel valued and cared for. Her professionalism, honesty, and personal touch made all the difference. We feel so fortunate to have had her by our side and would recommend her wholeheartedly to anyone looking for someone who truly puts their clients first.\n\nThank you for making this such a memorable and positive experience. She is truly exceptional at what she do!"],
    ["Brittany S.", "I had such a great experience working with Jenny as my realtor. We had a tricky situation, and she went above and beyond to make such a stressful time move as smoothly as possible. The personal sacrifices Jenny makes are unmatched by any other realtors out there. I will always recommend her to anyone I know looking to buy or sell a home in the OKC area."],
    ["Marissa B.", "Jenny is exceptional. Her attention to detail and prompt responses make her the full package. As a real estate agent myself and being out of state, I wanted the best to care for my family. In working with her, the process felt easy and we felt well cared for. Highly recommend."],
    ["Andrew M.", "Jenny is absolutely amazing. I highly recommend her due to her professionalism, kindness and great communication. She is the very best around!"],
    ["Kate B.", "Jenny is so much more than just your average realtor!!!! Get your hopes up, I promise she’ll go above and beyond them!\n\nJenny knew everything we didn’t and helped us feel confident in the house buying process. She became a dear friend over the time we spent house hunting and she’s kept in touch ever since. She had our back and put our interests first every time, even when it was inconvenient for her. We had such a great experience buying with her that we also sold our home with her when the time came to move. She went the extra mile getting our house ready to sell and had it up and sold within a month even selling at a less than ideal time of year (October).\n\nYou’re missing out on being so well taken care of if you choose anyone else."],
    ["Tabitha F.", "Jenny is one of the best realtors you can get. She goes the extra mile with EVERYTHING. She is well informed and extremely competent. I will be keeping her involved in every future home sale or purchase because she is just that good."],
    ["Donovan M.", "I’ve had the pleasure of working with Jenny for several months, as my landlord, and I can honestly say she has been wonderful to work with. She is responsive, understanding, professional, and genuinely cares about making sure you have a positive experience. Anytime I’ve had a question or needed something, she has been helpful and easy to communicate with. It’s refreshing to work with someone who is respectful, accommodating, and treats you like a person rather than just a tenant. My experience has been nothing but positive, and I would absolutely recommend her to anyone looking for a reliable and trustworthy landlord. You’ll be in good hands!"],
    // Earlier reviews
    ['Heather E.', 'We absolutely loved working with Jenny Haymore as our realtor! We had unique needs and felt like Jenny did not rush us and truly listened. She was warm, professional, customized, and detailed, and went above and beyond before, during, and even after we closed.'],
    ['Allison and Art C.', 'If you are not working with Jenny to buy or sell, you are missing out! From staging to curb appeal to picking up packages after closing, she helped us have a low-stress selling experience. She listens, remembers, and follows through on her commitments.'],
    ['Michael K.', 'Jenny is amazing! If you are a seller looking for a realtor who is on top of everything and meticulously prepared, she is who you want. She goes above and beyond.'],
    ['Katie O.', 'Jenny truly wanted us to find our home! She gave me a lot of confidence throughout the entire buying process, and even after we owned our home for over a year, she still took care of us!'],
    ['Courtney M.', 'Jenny simplified everything and made it feel so easy. We were overwhelmed and intimidated by all of our options. She helped us close in just 30 days!'],
    ['Melissa B.', 'I just wanted to thank you for all you did for us! Truly, you are remarkable. Above and beyond does not even cover it.'],
    ['Derek D.', 'We had a really great experience working with Jenny. She was super helpful throughout the whole process and always made herself available when I had questions or needed advice. Buying and selling a home can be stressful, but she made everything so much easier. She was honest, patient, and really cared about helping us make the right decisions.'],
    ['Michael B.', 'Personable, reliable, and knowledgeable. Will help guide you through entire process.'],
    ['Steve C.', 'Jenny is truly exceptional. She genuinely cares about her clients and always prioritizes their best interests. I worked with her as a lender on a transaction, and she was incredibly proactive and collaborative. Jenny ensured everything was handled smoothly, turning it into a team effort to close on time without issues.'],
    ['Paige J.', 'AMAZING!! She was very professional while also being friendly. She went above and beyond for me and my family. She knew so much and gave me confidence in the whole process. We got a great price for our home and it only took one weekend!'],
    ['Susie D.', 'If you need a great realtor, Jenny Haymore is the person you need. She is so professional and on top of everything that needs to be done. The BEST and most helpful realtor we have ever used. Plus, she sold our house in two weeks!'],
    ['Gavin O.', 'Jenny did an amazing job helping us buy our first home. From house searching and inspections to closing, she made the process smooth and easy. She was knowledgeable, helpful, and responsive to all of our questions.'],
    ['Aaron and Paula W.', 'We had such a great experience with Jenny Haymore while selling our home. She was kind, knowledgeable, competent, ethical, reliable, and professional. She listened to our concerns, kept us informed, and worked tirelessly to make selling our home easy.'],
    ['Paul C.', 'Jenny was fantastic to work with. We had a limited time frame to find a house, and she worked hard to help us find a place that was perfect for us. She had our best interests at heart and was kind, knowledgeable, and respectful.'],
    ['Mike and Linda B.', 'We were new to Oklahoma, and Jenny came highly recommended. She quickly established herself as qualified, knowledgeable, and experienced. It was clear she was willing to go the extra mile, making the whole process easy and stress-free.'],
    ['Olsen', 'I do not know what we would have done without Jenny! She listened to all of our needs, was attentive throughout the entire process, and made our first home buying journey an enormous success. We will continue to use her for future buying and selling.'],
    ['David K.', 'Now to address the best realtor in the business. Jenny, you have gone far and above what anyone would say a realtor does. It shows you really care and are genuinely happy not only to help one family, but in this case 3. We are incredibly grateful and could not be happier that you chose us to work with. Thank you.']
];

document.querySelectorAll('.review-track').forEach((track) => {
    track.innerHTML = reviews.map(([name, review]) => `
        <article class="review-card">
            <div class="stars" aria-label="Five out of five stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p class="review-text">${review}</p>
            <p class="review-name">${name}</p>
        </article>
    `).join('');

    const carousel = document.createElement('div');
    carousel.className = 'review-carousel';
    track.parentElement.insertBefore(carousel, track);
    carousel.appendChild(track);

    // Long reviews are shortened to a few lines with a "Read more" button.
    track.querySelectorAll('.review-text').forEach((text) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'review-more';
        button.textContent = 'Read more';
        button.setAttribute('aria-expanded', 'false');
        button.addEventListener('click', () => {
            const open = text.classList.toggle('open');
            button.textContent = open ? 'Read less' : 'Read more';
            button.setAttribute('aria-expanded', open);
        });
        text.after(button);
    });

    const updateReadMore = () => {
        track.querySelectorAll('.review-text:not(.open)').forEach((text) => {
            text.nextElementSibling.hidden = text.scrollHeight <= text.clientHeight + 2;
        });
    };
    updateReadMore();
    window.addEventListener('resize', updateReadMore);
    document.fonts?.ready.then(updateReadMore);

    ['previous', 'next'].forEach((direction) => {
        const control = document.createElement('button');
        control.className = `review-control ${direction}`;
        control.type = 'button';
        control.setAttribute('aria-label', `${direction === 'next' ? 'Next' : 'Previous'} reviews`);
        control.title = `${direction === 'next' ? 'Next' : 'Previous'} reviews`;
        control.innerHTML = direction === 'next' ? '&rarr;' : '&larr;';
        control.addEventListener('click', () => {
            track.scrollBy({ left: (direction === 'next' ? 1 : -1) * track.clientWidth * 0.9, behavior: 'smooth' });
        });
        carousel.appendChild(control);
    });

    startAutoScroll(track, carousel);
});

// Moves a review carousel forward one card every few seconds, then starts over.
// It waits while someone is reading (mouse over it, keyboard focus, an opened review),
// for a while after they touch or scroll it, and when it is off screen.
function startAutoScroll(track, carousel) {
    const STEP_MS = 4500;
    const WAIT_AFTER_USE_MS = 10000;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canHover = window.matchMedia('(hover: hover)').matches;
    let onScreen = false;
    let waitUntil = 0;

    new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; }, { threshold: 0.4 }).observe(carousel);

    ['pointerdown', 'touchmove', 'wheel', 'keydown'].forEach((type) => {
        carousel.addEventListener(type, () => { waitUntil = Date.now() + WAIT_AFTER_USE_MS; }, { passive: true });
    });

    const isBusy = () => !onScreen
        || document.hidden
        || Date.now() < waitUntil
        || (canHover && carousel.matches(':hover'))
        || carousel.querySelector(':focus-visible, .review-text.open');

    setInterval(() => {
        if (isBusy()) return;

        if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 5) {
            track.style.opacity = '0';
            setTimeout(() => {
                track.scrollTo({ left: 0, behavior: 'instant' });
                track.style.opacity = '';
            }, 400);
            return;
        }

        const [first, second] = track.children;
        track.scrollBy({ left: second.offsetLeft - first.offsetLeft, behavior: 'smooth' });
    }, STEP_MS);
}

document.querySelectorAll('[data-staging-track]').forEach((track) => {
    const controls = track.closest('.staging-showcase')?.querySelectorAll('[data-staging-direction]') || [];
    controls.forEach((control) => {
        control.addEventListener('click', () => {
            const direction = control.dataset.stagingDirection === 'next' ? 1 : -1;
            track.scrollBy({ left: direction * track.clientWidth * 0.85, behavior: 'smooth' });
        });
    });
});


// Lazy load images
document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('img').forEach(img => {
        img.setAttribute('loading', 'lazy');
    });
});
