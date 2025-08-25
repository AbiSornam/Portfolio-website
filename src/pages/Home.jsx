import React, { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import Island from '../models/Island'
import Loader from '../components/Loader'
import CustomSky from '../models/Sky'
import Bird from '../models/Bird'
import Plane from '../models/Plane'
import HomeInfo from '../components/HomeInfo';

    const Home = () => {
  const [isRotating, setIsRotating] = useState(false);
  const [currentStage, setCurrentStage] = useState(1); // Default to stage 1 so HomeInfo displays

  const adjustIslandForScreenSize = () => {
    let screenScale = null;
    let screenPostion = [0, -6.5, -43];
    let rotation = [0.1, 4.7, 0];

    if(window.innerWidth < 768) {
      screenScale = [0.9, 0.9, 0.9];
    } else {
      screenScale = [1, 1, 1];
    }
    

    return [screenScale, screenPostion,rotation];
  }
   const adjustPlaneForScreenSize = () => {
    let screenScale,screenPostion;
    
    

    if(window.innerWidth < 768) {
      screenScale = [0.8, 0.8, 0.8]; // larger
      screenPostion = [0, 2, 0];     // higher
    } else {
      screenScale = [1.2, 1.2, 1.2]; // larger
      screenPostion = [0, 3, 0];     // higher
    }
    

    return [screenScale, screenPostion];
  }
  const [islandScale, islandPosition,rotation] = adjustIslandForScreenSize();
  const [planeScale, planePosition] = adjustPlaneForScreenSize();


  return (

    <section className='w-full h-screen relative'>
      <div className='absolute top-10 left-0 right-0 z-10 flex items-center justify-center'>
        {currentStage && <HomeInfo currentStage={currentStage} />}
      </div>
        
        <Canvas className={`w-full h-screen bg-transparent ${isRotating?'cursor-grabbing':'cursor-grab'}`}//for that cursor
            camera={{near:0.1,far:1000}}>
               

                <Suspense fallback={<Loader/>}>
                <directionalLight position={[1, 1, 1]} intensity={2} /> 
                <ambientLight intensity={0.5} />
                <hemisphereLight skyColor="#b1e1ff" groundColor="#000000" intensity={1} />
                <CustomSky/>
                <Island
                position={islandPosition}
                scale={islandScale}
                rotation={rotation}
                isRotating={isRotating}
                setIsRotating={setIsRotating}
                setCurrentStage={setCurrentStage}
                />
                <Bird/>
                <Plane
                  isRotating={isRotating}
                  position={planePosition}
                  scale={planeScale}
                  rotation={[0,20,0]}
                />

                
                </Suspense>
            </Canvas>

    </section>
  );
}

export default Home