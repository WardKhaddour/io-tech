import { Header } from '../header'
import { BannerSlider } from './banner-slider'
import { HeaderWrapper } from './header-wrapper'

export const Banner = () => {
  return (
    <article className='relative min-h-screen' aria-label='Hero slider'>
      <HeaderWrapper>
        <Header />
      </HeaderWrapper>

      <BannerSlider />
    </article>
  )
}
