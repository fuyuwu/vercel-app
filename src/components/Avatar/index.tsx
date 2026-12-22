'use client';

import React from 'react';
import Image from 'next/image';
import styled from 'styled-components';

interface Props {
  sizes: string;
}

const preventDefault = (e: React.SyntheticEvent) => e.preventDefault();

// Deters casual saving only; the real safeguard is that /avatar.jpg itself is low resolution.
const Avatar: React.FC<Props> = ({ sizes }) => (
  <StyledAvatar
    src="/avatar.jpg"
    alt="FuFu"
    fill
    sizes={sizes}
    priority
    draggable={false}
    onContextMenu={preventDefault}
    onDragStart={preventDefault}
  />
);

const StyledAvatar = styled(Image)`
  object-fit: cover;
  object-position: center top;
  -webkit-touch-callout: none;
  -webkit-user-drag: none;
`;

export default Avatar;
