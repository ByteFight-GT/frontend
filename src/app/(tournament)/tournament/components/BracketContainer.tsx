"use client";

import React from 'react';

import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { UpperBracketBoard } from './BracketBoardUpper';


type BracketContainerProps = {
  disablePanning?: boolean;
  transformWrapperProps?: React.ComponentProps<typeof TransformWrapper>;
  transformComponentProps?: Omit<React.ComponentProps<typeof TransformComponent>, 'children'>;
}

/**
 * Wraps BracketBoard with zoom/pan functionality
 */
export const BracketContainer = (props: BracketContainerProps) => {
  return (
    <TransformWrapper 
    centerOnInit
    minScale={0.1} 
    maxScale={10}
    limitToBounds={false}
    doubleClick={{ disabled: true }}
    panning={{ disabled: props.disablePanning }}
    {...props.transformWrapperProps}>
      <TransformComponent {...props.transformComponentProps}>
        <UpperBracketBoard />
      </TransformComponent>
    </TransformWrapper>
  );
};
