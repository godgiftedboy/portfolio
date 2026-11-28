import React from 'react'
import { BentoGrid, BentoGridItem } from './ui/BentoGrid'
import { gridItems } from '@/data'

const Grid = () => {
  return (
    <section id='about' aria-labelledby='about-heading'>
        <h2 id='about-heading' className='sr-only'>About me</h2>
        <BentoGrid>
            {gridItems.map(({id,title,description,body,className,img,
                          imgClassName,titleClassName,spareImg})=>(
                <BentoGridItem
                id={id}
                key={id}
                title={title}
                description={description}
                body={body}
                className={className}
                img={img}
                imgClassName={imgClassName}
                titleClassName={titleClassName}
                spareImg={spareImg}
                />
            ))
            }
        </BentoGrid>
    </section>
  )
}

export default Grid