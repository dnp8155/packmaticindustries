/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
  		opacity: Object.fromEntries(Array.from({ length: 101 }, (_, i) => [i, `${i / 100}`])),
  		borderRadius: {
  			DEFAULT: '2px',
  			lg: 'var(--radius)',
  			md: '2px',
  			sm: '2px',
  			xl: '2px',
  			'2xl': '2px',
  			'3xl': '2px'
  		},
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			success: {
  				DEFAULT: 'hsl(var(--success))',
  				foreground: 'hsl(var(--success-foreground))'
  			},
  			void: {
  				DEFAULT: 'hsl(var(--void))',
  				foreground: 'hsl(var(--void-foreground))'
  			},
  			graphite: 'hsl(var(--graphite))',
  			olive: 'hsl(var(--olive))',
  			kraft: 'hsl(var(--kraft))',
  			cardboard: 'hsl(var(--cardboard))',
  			steel: 'hsl(var(--steel))',
  			concrete: 'hsl(var(--concrete))',
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		fontFamily: {
  			heading: ['var(--font-heading)'],
  			body: ['var(--font-body)'],
  			display: ['var(--font-display)'],
  			mono: ['var(--font-mono)']
  		},
  		boxShadow: {
  			panel: '0 1px 0 rgba(16,18,17,0.04), 0 20px 44px -30px rgba(16,18,17,0.38)',
  			lift: '0 1px 2px rgba(16,18,17,0.06), 0 26px 46px -24px rgba(16,18,17,0.42)',
  			'lift-lg': '0 44px 90px -44px rgba(16,18,17,0.62)',
  			hard: '7px 7px 0 0 hsl(var(--void))',
  			'signal': '0 24px 60px -30px rgba(217,155,72,0.5)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: { height: '0' },
  				to: { height: 'var(--radix-accordion-content-height)' }
  			},
  			'accordion-up': {
  				from: { height: 'var(--radix-accordion-content-height)' },
  				to: { height: '0' }
  			},
  			float: {
  				'0%, 100%': { transform: 'translate3d(0, 0, 0)' },
  				'50%': { transform: 'translate3d(0, -10px, 0)' }
  			},
  			floatSlow: {
  				'0%, 100%': { transform: 'translate3d(0, 0, 0)' },
  				'50%': { transform: 'translate3d(0, -16px, 0)' }
  			},
  			marquee: {
  				from: { transform: 'translateX(0)' },
  				to: { transform: 'translateX(-50%)' }
  			},
  			fadeUp: {
  				from: { opacity: '0', transform: 'translate3d(0, 22px, 0)' },
  				to: { opacity: '1', transform: 'translate3d(0, 0, 0)' }
  			},
  			riseIn: {
  				from: { opacity: '0', transform: 'translate3d(0, 40px, 0)' },
  				to: { opacity: '1', transform: 'translate3d(0, 0, 0)' }
  			},
  			lineGrow: {
  				from: { transform: 'scaleX(0)' },
  				to: { transform: 'scaleX(1)' }
  			},
  			blink: {
  				'0%, 100%': { opacity: '1' },
  				'50%': { opacity: '0.25' }
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			float: 'float 7s ease-in-out infinite',
  			'float-slow': 'floatSlow 11s ease-in-out infinite',
  			marquee: 'marquee 46s linear infinite',
  			'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
  			'rise-in': 'riseIn 1s cubic-bezier(0.22, 1, 0.36, 1) both',
  			'line-grow': 'lineGrow 1.1s cubic-bezier(0.22, 1, 0.36, 1) both',
  			blink: 'blink 2.6s ease-in-out infinite'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}
