import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { BodyMap } from '../components/BodyMap'

describe('BodyMap', () => {
  it('renders body map with aria label', () => {
    render(<BodyMap ariaLabel="Test body map" />)
    expect(screen.getByRole('group', { name: 'Test body map' })).toBeInTheDocument()
  })

  it('calls onRegionSelect when region clicked', () => {
    const onSelect = vi.fn()
    render(<BodyMap onRegionSelect={onSelect} />)
    fireEvent.click(document.getElementById('bodymap-region-head')!)
    expect(onSelect).toHaveBeenCalledOnce()
    expect(onSelect.mock.calls[0][0]).toMatchObject({ id: 'head', name: 'Head / Face' })
  })

  it('does not call onRegionSelect in readOnly mode', () => {
    const onSelect = vi.fn()
    render(<BodyMap readOnly onRegionSelect={onSelect} />)
    fireEvent.click(document.getElementById('bodymap-region-head')!)
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('renders internal organs view', () => {
    render(<BodyMap layer="internal" side="front" />)
    expect(screen.getByLabelText('Heart')).toBeInTheDocument()
  })
})
