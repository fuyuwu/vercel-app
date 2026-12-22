import { describe, it, expect } from 'vitest';
import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import Avatar from '.';

describe('Avatar', () => {
  it('擋下右鍵選單與拖曳', () => {
    render(<Avatar sizes="140px" />);
    const img = screen.getByAltText('FuFu');

    const contextMenu = createEvent.contextMenu(img);
    fireEvent(img, contextMenu);
    expect(contextMenu.defaultPrevented).toBe(true);

    const dragStart = createEvent.dragStart(img);
    fireEvent(img, dragStart);
    expect(dragStart.defaultPrevented).toBe(true);
    expect(img).toHaveAttribute('draggable', 'false');
  });
});
