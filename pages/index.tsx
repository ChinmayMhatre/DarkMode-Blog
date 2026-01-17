import type { NextPage } from 'next'
import Head from 'next/head'
import { useTheme } from 'next-themes'

const Home: NextPage = () => {
  const { theme, setTheme } = useTheme()

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <Head>
        <title>PhotoDesignApp</title>
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Spline+Sans:wght@400;500;700;800&display=swap" rel="stylesheet"/>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet"/>
      </Head>

      <div className="layout-container flex h-full grow flex-col">
        <div className="flex flex-1 justify-center">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            <header className="flex items-center justify-between whitespace-nowrap border-b border-gray-200 dark:border-gray-800 px-10 py-3">
              <div className="flex items-center gap-4">
                <div className="size-6 text-primary">
                  <span className="material-symbols-outlined" style={{fontSize: "24px"}}>photo_camera</span>
                </div>
                <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">PhotoDesignApp</h2>
              </div>
              <div className="flex flex-1 justify-end gap-8">
                <div className="flex items-center gap-9">
                  <a className="text-sm font-medium leading-normal" href="#">Features</a>
                  <a className="text-sm font-medium leading-normal" href="#">Pricing</a>
                  <a className="text-sm font-medium leading-normal" href="#">Sign In</a>
                </div>
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">
                  <span className="truncate">Get Started</span>
                </button>
                <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em]">
                  <span className="truncate">Toggle Mode</span>
                </button>
              </div>
            </header>
            <main className="flex-grow">
              <div className="@container">
                <div className="p-4">
                  <div className="flex min-h-[480px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-4" style={{backgroundImage: 'linear-gradient(rgba(16, 28, 34, 0.7) 0%, rgba(16, 28, 34, 0.9) 100%), url("/background.png")'}}>
                    <div className="flex flex-col gap-2 text-center">
                      <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em]">
                        Unlock Your Creativity with PhotoDesignApp
                      </h1>
                      <h2 className="text-gray-300 text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal">
                        The easiest way to create stunning photo designs in minutes.
                      </h2>
                    </div>
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em]">
                      <span className="truncate">Get Started for Free</span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-10 px-4 py-10 @container">
                <div className="flex flex-col gap-4 text-center">
                  <h1 className="tracking-light text-[32px] font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px] mx-auto">
                    Powerful Features
                  </h1>
                  <p className="text-base font-normal leading-normal max-w-[720px] mx-auto text-gray-600 dark:text-gray-400">Discover what makes our app the best choice for your design needs.</p>
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4 p-0">
                  <div className="flex flex-1 gap-3 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark p-4 flex-col items-center text-center">
                    <div className="text-primary p-3 rounded-full bg-primary/20">
                      <span className="material-symbols-outlined" style={{fontSize: "24px"}}>edit</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h2 className="text-base font-bold leading-tight">Intuitive Editing Tools</h2>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">Effortlessly edit your photos with our user-friendly tools.</p>
                    </div>
                  </div>
                  <div className="flex flex-1 gap-3 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark p-4 flex-col items-center text-center">
                    <div className="text-primary p-3 rounded-full bg-primary/20">
                      <span className="material-symbols-outlined" style={{fontSize: "24px"}}>photo_library</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h2 className="text-base font-bold leading-tight">Vast Template Library</h2>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">Choose from thousands of professionally designed templates.</p>
                    </div>
                  </div>
                  <div className="flex flex-1 gap-3 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-background-dark p-4 flex-col items-center text-center">
                    <div className="text-primary p-3 rounded-full bg-primary/20">
                      <span className="material-symbols-outlined" style={{fontSize: "24px"}}>groups</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <h2 className="text-base font-bold leading-tight">Seamless Collaboration</h2>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-normal leading-normal">Work together with your team in real-time on any project.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-8 p-4 py-10 bg-gray-100 dark:bg-background-dark rounded-xl mx-4">
                <div className="flex flex-col gap-3 max-w-2xl mx-auto text-center">
                  <div className="flex justify-center">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-16" style={{backgroundImage: 'url("/portrait.png")'}}></div>
                  </div>
                  <p className="text-lg font-normal leading-normal">
                    "This app has completely transformed my design workflow. It's so easy to use and the results are always professional. I highly recommend it!"
                  </p>
                  <div className="flex flex-col items-center">
                    <p className="text-base font-medium leading-normal">Jane Doe</p>
                    <div className="flex gap-0.5 text-primary">
                      <span className="material-symbols-outlined !text-yellow-400" style={{fontVariationSettings: "'FILL' 1", fontSize: "20px"}}>star</span>
                      <span className="material-symbols-outlined !text-yellow-400" style={{fontVariationSettings: "'FILL' 1", fontSize: "20px"}}>star</span>
                      <span className="material-symbols-outlined !text-yellow-400" style={{fontVariationSettings: "'FILL' 1", fontSize: "20px"}}>star</span>
                      <span className="material-symbols-outlined !text-yellow-400" style={{fontVariationSettings: "'FILL' 1", fontSize: "20px"}}>star</span>
                      <span className="material-symbols-outlined !text-yellow-400" style={{fontVariationSettings: "'FILL' 1", fontSize: "20px"}}>star</span>
                    </div>
                  </div>
                </div>
              </div>
            </main>
            <footer className="flex flex-col gap-6 px-5 py-10 text-center @container mt-10 border-t border-gray-200 dark:border-gray-800">
              <div className="flex flex-wrap items-center justify-center gap-6 @[480px]:flex-row @[480px]:justify-around">
                <a className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal min-w-40" href="#">About Us</a>
                <a className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal min-w-40" href="#">Contact</a>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="#">
                  <div className="text-gray-500 dark:text-gray-400">
                    <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd"></path></svg>
                  </div>
                </a>
                <a href="#">
                  <div className="text-gray-500 dark:text-gray-400">
                    <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path></svg>
                  </div>
                </a>
                <a href="#">
                  <div className="text-gray-500 dark:text-gray-400">
                    <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.08 2.465c.636-.247 1.363-.416 2.427-.465C9.53 2.013 9.884 2 12.315 2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm6.406-11.845a1.25 1.25 0 100 2.5 1.25 1.25 0 000-2.5z" fillRule="evenodd"></path></svg>
                  </div>
                </a>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">© 2023 PhotoDesignApp. All rights reserved.</p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
