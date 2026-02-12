setTimeout(()=>{
    document.getElementById('modelMenu').style.bottom="0";
}, 7000);

window.addEventListener('scroll', () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
        document.getElementById('modelMenu').style.bottom="0";
    }
});
