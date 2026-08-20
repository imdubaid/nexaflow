export default function Insights({ className = '' }) {
    return (
        <svg
            className={className}
            viewBox='0 0 470 85'
            width='100%'
            height='auto'
            preserveAspectRatio='xMidYMid meet'
            xmlns='http://www.w3.org/2000/svg'
            role='img'
            aria-label='Intelligent insights'>
            <rect x='0' y='0' width='470' height='85' rx='12' fill='#111827' />

            <rect x='30' y='40' width='25' height='22' rx='3' fill='#7c3aed' />

            <rect x='70' y='25' width='25' height='37' rx='3' fill='#8b5cf6' />

            <rect x='110' y='10' width='25' height='52' rx='3' fill='#a78bfa' />

            <rect x='150' y='-10' width='25' height='72' rx='3' fill='#c4b5fd' />

            <text x='210' y='48' fontFamily='Arial, sans-serif' fontSize='14' fill='#d1d5db'>
                +28% efficiency
            </text>
        </svg>
    );
}
