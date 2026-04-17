const adminReviewsList = document.getElementById('admin-reviews-list');

function renderAdminReviews() {
    const reviews = JSON.parse(localStorage.getItem('ethanim-reviews')) || [];

    if (!adminReviewsList) return;

    if (reviews.length === 0) {
        adminReviewsList.innerHTML = `
            <div class="no-reviews" id="admin-no-reviews">
                <i class="fas fa-star"></i>
                <p>No reviews have been posted yet.</p>
            </div>
        `;
        return;
    }

    adminReviewsList.innerHTML = reviews.map(review => `
        <div class="review-item">
            <div class="review-product">${review.product}</div>
            <div class="review-header">
                <div class="review-name">${review.name}</div>
                <button class="delete-review-btn" data-review-id="${review.id}" title="Delete this review">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
            <div class="review-rating">
                ${'<i class="fas fa-star"></i>'.repeat(review.rating)}${'<i class="far fa-star"></i>'.repeat(5 - review.rating)}
                <span style="margin-left: 8px; color: #FFC107;">${review.rating}/5</span>
            </div>
            ${review.comment ? `<p class=\"review-text\">${review.comment}</p>` : ''}
            <div class="review-date">Posted on ${review.date}</div>
        </div>
    `).join('');
}

function deleteReview(reviewId) {
    const id = Number(reviewId);
    if (!id) return;

    if (!confirm('Are you sure you want to delete this review?')) {
        return;
    }

    const reviews = JSON.parse(localStorage.getItem('ethanim-reviews')) || [];
    const remaining = reviews.filter(review => review.id !== id);
    localStorage.setItem('ethanim-reviews', JSON.stringify(remaining));
    renderAdminReviews();
}

if (adminReviewsList) {
    adminReviewsList.addEventListener('click', (event) => {
        const deleteBtn = event.target.closest('.delete-review-btn');
        if (!deleteBtn) return;
        deleteReview(deleteBtn.dataset.reviewId);
    });
}

renderAdminReviews();
