import React from 'react'

const stories = [
  { id: 1, img: '/assets/products/story_dog.png', handle: '@lovehannah_h', caption: 'Bandit getting all the purified air 🐾' },
  { id: 2, img: '/assets/products/playroom_bg.png', handle: '@energytreeanne', caption: 'NOAH IS INTO THE NEW AIR PURIFIER #saffairsquad' },
  { id: 3, img: '/assets/products/story_kid.png', handle: '@interiorofmylife', caption: 'GLAD SAFFAIR HAS BEEN A GOOD HOUSEGUEST ✨' },
  { id: 4, img: '/assets/products/playroom_sand.png', handle: '@hope_honey', caption: 'Look at what it filtered out from our air! WOW' },
  { id: 5, img: '/assets/products/playroom_moss.png', handle: '@bruce_and_clark', caption: 'BRUCE APPROVES ❤️' }
]

export default function SocialStoriesSlider() {
  // Duplicate the array to create a seamless infinite marquee
  const marqueeStories = [...stories, ...stories]

  return (
    <section className="social-stories-section">
      <div className="social-stories-header">
        <h2 className="stories-heading">Loved by families everywhere.</h2>
        <p className="stories-subheading">Together, we've normalized having deep feelings for an air purifier.</p>
      </div>

      <div className="stories-marquee-container">
        <div className="stories-marquee-track">
          {marqueeStories.map((story, idx) => (
            <div key={`${story.id}-${idx}`} className="story-card">
              <img src={story.img} alt={story.caption} className="story-image" loading="lazy" />
              <div className="story-overlay">
                <div className="story-header">
                  <div className="story-avatar" />
                  <span className="story-handle">{story.handle}</span>
                </div>
                <div className="story-footer">
                  <p className="story-caption">{story.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
