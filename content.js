(() => {

    let current = window.scrollY;
    let target = current;

    const ease = 0.08;

    let ticking = false;

    function animate() {

        current += (target - current) * ease;

        if (Math.abs(target - current) < 0.2) {
            current = target;
        }

        window.scrollTo(0, current);

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener("wheel", e => {

        e.preventDefault();

        target += e.deltaY;

        const max =
            document.documentElement.scrollHeight -
            window.innerHeight;

        if (target < 0) target = 0;
        if (target > max) target = max;

    }, {
        passive: false
    });

})();