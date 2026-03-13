// SafeHer — Status Badge Component

function StatusBadge({ status, label }) {
    const statusClass = status === 'verified' ? 'verified' : status === 'danger' ? 'danger' : 'unverified';

    return (
        <span className={`status-badge ${statusClass}`}>
            <span className="status-badge-dot" />
            {label || status}
        </span>
    );
}

export default StatusBadge;
