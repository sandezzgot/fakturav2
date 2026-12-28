import React from 'react';
import {Composition} from 'remotion';
import {Reel,TOTAL,EmotionPreview,IntroSample} from './Reel';
export const Root=()=> <><Composition id='Socket' component={Reel} width={1080} height={1920} fps={30} durationInFrames={TOTAL}/><Composition id='Emotions' component={EmotionPreview} width={720} height={1280} fps={30} durationInFrames={240}/><Composition id='IntroSample' component={IntroSample} width={1080} height={1920} fps={30} durationInFrames={138}/></>;
