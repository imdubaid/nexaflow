export default function Workflow({ className = '' }) {
    return (
        <svg
            className={className}
            viewBox='0 0 470 85'
            width='100%'
            height='auto'
            preserveAspectRatio='xMidYMid meet'
            xmlns='http://www.w3.org/2000/svg'
            role='img'
            aria-label='Workflow automation'>
            <rect x='0' y='0' width='470' height='85' rx='12' fill='#111827' />

            <circle cx='40' cy='42' r='12' fill='#a78bfa' />

            <line x1='65' y1='42' x2='130' y2='42' stroke='#6b7280' strokeWidth='3' />

            <circle cx='155' cy='42' r='12' fill='#60a5fa' />

            <line x1='180' y1='42' x2='245' y2='42' stroke='#6b7280' strokeWidth='3' />

            <circle cx='270' cy='42' r='12' fill='#34d399' />

            <line x1='295' y1='42' x2='370' y2='42' stroke='#6b7280' strokeWidth='3' />

            <circle cx='395' cy='42' r='12' fill='#fbbf24' />
        </svg>
    );
}
