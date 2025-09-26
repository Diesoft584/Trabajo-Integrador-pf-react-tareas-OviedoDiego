import { Box } from '@mui/material'
import { keyframes } from '@mui/system'

const spin = keyframes`
  from { transform: rotate(0turn); }
  to   { transform: rotate(1turn); }
`



export default function ReactAtom({ size = 140, speed = '16s' }) {
    return (
        <Box
            component="svg"
            viewBox="0 0 841.9 595.3"
            role="img"
            aria-label="React spinning logo"
            sx={{
                width: size,
                height: size,

                animation: `${spin} ${speed} linear infinite`,

                '@media (prefers-reduced-motion: reduce)': { animation: 'none' },

                filter: 'drop-shadow(0 0 18px rgba(97,218,251,.25))',
                display: 'block',
            }}
        >

            <g fill="none" stroke="#61DAFB" strokeWidth="18">

                <ellipse cx="420.9" cy="296.5" rx="165" ry="380" />
                <ellipse cx="420.9" cy="296.5" rx="165" ry="380" transform="rotate(60 420.9 296.5)" />
                <ellipse cx="420.9" cy="296.5" rx="165" ry="380" transform="rotate(120 420.9 296.5)" />
            </g>

            <circle cx="420.9" cy="296.5" r="48" fill="#61DAFB" />
        </Box>
    )
}
