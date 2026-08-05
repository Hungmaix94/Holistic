import React from 'react';
import Header from './Header';
import ImageFrame from './ImageFrame';
import ServicesList from './ServicesList';

export default function StageOfLife() {
  return (
    <section className="w-full py-base-vertical px-base-pading md:px-base-s lg:px-base-7xl xl:px-base-pading bg-static-background-secondary  rounded-tr-2xl md:rounded-tr-xl lg:rounded-tr-2xl overflow-hidden">
      <div className="flex flex-col gap-base-7xl w-full @container container mx-auto">
        <Header />
        
        {/* 
          Layout:
          - Mobile: ServicesList first, ImageFrame second (DOM order handles this with order classes)
          - Desktop (md+): ImageFrame on the left (450/1170 width), ServicesList on the right
        */}
        <div className="flex flex-col md:flex-row gap-base-3xl md:gap-0 md:justify-between pt-base-4xl px-base-3xl md:p-0 w-full">
          <div className="order-2 md:order-1 w-full md:w-[calc(450/1170*100%)]">
            <ImageFrame />
          </div>
          <div className="order-1 md:order-2 w-full md:w-[calc(600/1170*100%)]">
            <ServicesList />
          </div>
        </div>
      </div>
    </section>
  );
}
