const likeButton = document.querySelector('.like');

const toggleClass = (element, className) => {
    element.classList.toggle(className);
}

likeButton.addEventListener("click", () => {
    toggleClass(likeButton, 'is-Liked')
})