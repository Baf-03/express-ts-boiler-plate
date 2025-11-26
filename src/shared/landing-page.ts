/**
 * Landing page HTML template
 */
export function getLandingPageHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Four Ways - Smart Navigation for Everyone</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        'heading': ['Space Grotesk', 'sans-serif'],
                        'body': ['DM Sans', 'sans-serif'],
                    },
                    colors: {
                        primary: '#374151',
                        secondary: '#6366f1',
                        accent: '#6366f1',
                        muted: '#f8fafc',
                    }
                }
            }
        }
    </script>
    <style>
        .gradient-bg { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
    </style>
</head>
<body class="font-body bg-white text-primary">
    <nav class="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-200 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center space-x-2">
                    <div class="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                        <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/>
                        </svg>
                    </div>
                    <span class="font-heading font-bold text-xl">Four Ways</span>
                </div>
                <div class="hidden md:flex items-center space-x-8">
                    <a href="#features" class="text-gray-600 hover:text-secondary transition-colors">Features</a>
                    <a href="#download" class="text-gray-600 hover:text-secondary transition-colors">Download</a>
                    <button class="bg-secondary text-white px-6 py-2 rounded-lg hover:bg-indigo-600 transition-colors font-medium">
                        Get Started
                    </button>
                </div>
            </div>
        </div>
    </nav>

    <section class="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto text-center">
            <h1 class="font-heading font-bold text-4xl md:text-6xl text-primary mb-6">
                Navigate Smarter with <span class="text-secondary">Four Ways</span>
            </h1>
            <p class="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                The intelligent navigation app that finds the best route every time.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button class="bg-secondary text-white px-8 py-4 rounded-xl hover:bg-indigo-600 transition-all font-semibold text-lg shadow-lg">
                    Download Now
                </button>
            </div>
            <div class="mt-12 p-4 bg-green-50 rounded-lg inline-block">
                <p class="text-green-700 font-medium">✅ API Server Running Successfully</p>
            </div>
        </div>
    </section>

    <section id="features" class="py-20 bg-muted">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="font-heading font-bold text-3xl md:text-5xl text-primary mb-4">Features</h2>
            </div>
            <div class="grid md:grid-cols-3 gap-8">
                <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                    <div class="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                        <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                    </div>
                    <h3 class="font-heading font-semibold text-xl mb-4">Real-Time Updates</h3>
                    <p class="text-gray-600">Get instant notifications about traffic and alternative routes.</p>
                </div>
                <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                    <div class="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                        <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                    </div>
                    <h3 class="font-heading font-semibold text-xl mb-4">Offline Navigation</h3>
                    <p class="text-gray-600">Download maps for offline use anywhere.</p>
                </div>
                <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                    <div class="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                        <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                        </svg>
                    </div>
                    <h3 class="font-heading font-semibold text-xl mb-4">Privacy First</h3>
                    <p class="text-gray-600">Your location data stays private and secure.</p>
                </div>
            </div>
        </div>
    </section>

    <footer class="bg-primary text-white py-8">
        <div class="max-w-7xl mx-auto px-4 text-center">
            <p>&copy; ${new Date().getFullYear()} Four Ways. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>`;
}

