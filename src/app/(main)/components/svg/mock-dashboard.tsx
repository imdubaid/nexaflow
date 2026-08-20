import * as React from 'react';

const MockDashboard = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 720' preserveAspectRatio='xMidYMid meet' {...props}>
        <defs>
            <filter id='shadow' x='-20%' y='-20%' width='140%' height='140%'>
                <feDropShadow dx={0} dy={18} stdDeviation={25} floodColor='#000000' floodOpacity={0.12} />
            </filter>
        </defs>
        <g transform='translate(0 0)'>
            <rect x={0} y={0} width={1200} height={720} rx={28} fill='#ffffff' filter='url(#shadow)' />
            <rect x={0} y={0} width={1200} height={70} rx={28} fill='#f3f4f6' />
            <rect x={0} y={35} width={1200} height={35} fill='#f3f4f6' />
            <circle cx={35} cy={35} r={7} fill='#d1d5db' />
            <circle cx={58} cy={35} r={7} fill='#d1d5db' />
            <circle cx={81} cy={35} r={7} fill='#d1d5db' />
            <text x={50} y={125} fontFamily='Arial, sans-serif' fontSize={22} fontWeight={700} fill='#111827'>
                {'\n      Operations Overview\n    '}
            </text>
            <text x={50} y={153} fontFamily='Arial, sans-serif' fontSize={14} fill='#6b7280'>
                {'\n      Monday, August 17\n    '}
            </text>
            <rect x={50} y={190} width={340} height={150} rx={18} fill='#f5f3ff' />
            <text x={75} y={225} fontFamily='Arial, sans-serif' fontSize={14} fill='#6b7280'>
                {'\n      Active workflows\n    '}
            </text>
            <text x={75} y={290} fontFamily='Arial, sans-serif' fontSize={42} fontWeight={700} fill='#4c1d95'>
                {'\n      128\n    '}
            </text>
            <rect x={430} y={190} width={340} height={150} rx={18} fill='#eff6ff' />
            <text x={455} y={225} fontFamily='Arial, sans-serif' fontSize={14} fill='#6b7280'>
                {'\n      Time saved\n    '}
            </text>
            <text x={455} y={290} fontFamily='Arial, sans-serif' fontSize={42} fontWeight={700} fill='#1d4ed8'>
                {'\n      42%\n    '}
            </text>
            <rect x={810} y={190} width={340} height={150} rx={18} fill='#ecfdf5' />
            <text x={835} y={225} fontFamily='Arial, sans-serif' fontSize={14} fill='#6b7280'>
                {'\n      Tasks automated\n    '}
            </text>
            <text x={835} y={290} fontFamily='Arial, sans-serif' fontSize={42} fontWeight={700} fill='#047857'>
                {'\n      3.8k\n    '}
            </text>
            <text x={50} y={400} fontFamily='Arial, sans-serif' fontSize={17} fontWeight={700} fill='#111827'>
                {'\n      Weekly activity\n    '}
            </text>
            <rect x={50} y={425} width={1100} height={250} rx={18} fill='#fafafa' />
            <line x1={80} y1={485} x2={1120} y2={485} stroke='#e5e7eb' />
            <line x1={80} y1={550} x2={1120} y2={550} stroke='#e5e7eb' />
            <line x1={80} y1={615} x2={1120} y2={615} stroke='#e5e7eb' />
            <polyline
                points='         90,610         180,555         270,580         360,500         450,535         540,470         630,495         720,435         810,470         900,415         1010,445         1110,390       '
                fill='none'
                stroke='#7c3aed'
                strokeWidth={5}
                strokeLinecap='round'
                strokeLinejoin='round'
            />
            <circle cx={90} cy={610} r={6} fill='#7c3aed' />
            <circle cx={180} cy={555} r={6} fill='#7c3aed' />
            <circle cx={270} cy={580} r={6} fill='#7c3aed' />
            <circle cx={360} cy={500} r={6} fill='#7c3aed' />
            <circle cx={450} cy={535} r={6} fill='#7c3aed' />
            <circle cx={540} cy={470} r={6} fill='#7c3aed' />
            <circle cx={630} cy={495} r={6} fill='#7c3aed' />
            <circle cx={720} cy={435} r={6} fill='#7c3aed' />
            <circle cx={810} cy={470} r={6} fill='#7c3aed' />
            <circle cx={900} cy={415} r={6} fill='#7c3aed' />
            <circle cx={1010} cy={445} r={6} fill='#7c3aed' />
            <circle cx={1110} cy={390} r={6} fill='#7c3aed' />
        </g>
    </svg>
);
export default MockDashboard;
