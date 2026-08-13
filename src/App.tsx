import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { InvitationOpening } from './components/invitation/InvitationOpening'
import { Hero } from './components/invitation/Hero'
import { Story } from './components/invitation/Story'
import { DateSection } from './components/invitation/DateSection'
import { Venue } from './components/invitation/Venue'
import { FinalSection } from './components/invitation/FinalSection'
import { MusicController } from './components/invitation/MusicController'
import { BackToTop } from './components/ui/BackToTop'
import { Heritage } from './components/invitation/Heritage'


function App() {
  const [isOpened, setIsOpened] = useState(false)

  return (
    <>
      <AnimatePresence>
        {!isOpened && (
          <InvitationOpening
            onOpen={() => {
              setIsOpened(true)
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpened && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.5,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div id="home"><Hero isRevealed={isOpened} /></div>

            <div id="story"><Story /></div>

            <div id="wedding"><DateSection /></div>

            {/* <EventTimeline /> */}

            {/* <div id="photos"><Gallery /></div> */}

            <Heritage />

            <div id="venue"><Venue /></div>

            {/* <FinalSection /> */}
          </motion.main>
        )}
      </AnimatePresence>

      <MusicController isActive={isOpened} />

      {isOpened && <BackToTop />}
    </>
  )
}

export default App
