import gsap from 'gsap'
import { useMediaQuery } from 'react-responsive'
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/all';
const HeroSection = () => {
    // device variables
    const isMobile = useMediaQuery({maxWidth: 768});
    const isTablet = useMediaQuery({maxWidth: 1024});
    // gsap animations
    useGSAP(
        () => {


            const titleSplit = SplitText.create('.hero-title', {
                type: 'chars'
            });

            const tl = gsap.timeline({
                delay: 1,
            });

            tl
            .to('.hero-content', {
                opacity: 1,
                y: 0,
                ease: 'power1.inOut'
            })
            .to('.hero-text-scroll', {
                duration: 1,
                clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
                ease: 'circ.out'
            },
            // starts the animation 0.5s earlier
            '-=0.5'
            );

            tl
            .from(titleSplit.chars, {
                yPercent: 200,
                stagger: 0.02,
                ease: 'power2.out'
            }, 
            '-=0.5'
            );

            const heroTL = gsap.timeline({
                scrollTrigger: {
                    trigger: '.hero-container',
                    start: '1% top',
                    end: 'bottom top',
                    scrub: true   
                }
            });

            heroTL.to('.hero-container', {
                rotate: 7,
                scale: 0.9,
                yPercent: 30,
                ease: 'power1.inOut'
            });

        }, {}, []
    )

  return (
   <section className='bg-main-bg'>
        <div className='hero-container'>
            {/* device display  */}
                {isTablet 
                    ? (<>
                           {isMobile && (
                            <img 
                                src="/images/hero-bg.png" 
                                className=' absolute bottom-40 size-full object-cover'
                            />
                           )}
                           <img 
                            src="/images/hero-img.png" 
                            className='absolute bottom-0 left-1/2 -translate-x-1/2 object-auto '
                           />                 
                      </>)
                    : (
                    // video
                    <video 
                        src="/videos/hero-bg.mp4" 
                        autoPlay
                        muted
                        playsInline
                        className='absolute inset-0 w-full object-cover'
                    />
                    )}

            

            {/* hero-content */}
            <div className=' hero-content'>
                <div className='overflow-hidden'>
                    <h1 className='hero-title'>Freaking Delicious</h1>
                </div>
                <div 
                    className='hero-text-scroll'
                    style={{
                        clipPath: "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)"
                    }}
                >
                    <div className='hero-subtitle'>
                        <h1>Protein + Caffine</h1>
                        
                    </div>   
                </div>

                <h2>
                    Live life to the fullest  with SPYLT: Shatter boredom and embrace
                    your inner kid with every deliciously smooth chug.
                </h2>

                <div className='hero-button'>
                    <p>Chug a SPYLT</p>
                </div>

            </div>

        </div>
   </section>
  )
}

export default HeroSection