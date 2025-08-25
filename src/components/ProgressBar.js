export default function ProgressBar({ current, target, isComplete }) {
    const percentage = Math.min((current / target) * 100, 100);
    const remaining = Math.max(target - current, 0);

    return (
        <div className="progress-container">
            <div className="subtotal-item">
                <span>Subtotal</span>
                <b>₹ {current}</b>
            </div>
            <hr />
            {isComplete ? (
                <div className="free-product-container">
                    You got a FREE Wireless Mouse!
                </div>
            ) : (
                <>
                    <div className="add-progress-bar-container">
                        <p className="progress-amount ">
                            Add ₹{remaining} more to get a FREE Wireless Mouse!
                        </p>
                        <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${percentage}%` }} />
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
