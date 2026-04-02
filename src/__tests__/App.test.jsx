import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import App from '../App'

const mockedItems = vi.hoisted(() => [
    { title: 'Build', definition: 'Compile and package the app' },
    { title: 'Test', definition: 'Run automated checks' },
    { title: 'Deploy', definition: 'Release to target environment' },
])

vi.mock('../assets/hero.png', () => ({
    default: 'hero.png',
}))

vi.mock('../assets/content.json', () => ({
    items: mockedItems,
}))

vi.mock('../components/Definition', () => ({
    default: ({ title, description }) => (
        <article data-testid="definition">
            <h2>{title}</h2>
            <p>{description}</p>
        </article>
    ),
}))

describe('App', () => {
    it('renders the main hero heading and subtitle', () => {
        render(<App />)

        expect(screen.getByText('CICD')).toBeTruthy()
        expect(screen.getByText(/with github actions/i)).toBeTruthy()
    })

    it('renders the hero image with expected class and dimensions', () => {
        const { container } = render(<App />)

        const heroImage = container.querySelector('img.base')
        expect(heroImage).toBeTruthy()
        expect(heroImage?.getAttribute('src')).toContain('hero.png')
        expect(heroImage?.getAttribute('width')).toBe('170')
        expect(heroImage?.getAttribute('height')).toBe('179')
    })

    it('renders one Definition per item from content.json', () => {
        render(<App />)

        const definitions = screen.getAllByTestId('definition')
        expect(definitions).toHaveLength(mockedItems.length)

        mockedItems.forEach((item) => {
            expect(screen.getByText(item.title)).toBeTruthy()
            expect(screen.getByText(item.definition)).toBeTruthy()
        })
    })

    it('renders page structure sections and separators', () => {
        const { container } = render(<App />)

        expect(container.querySelector('section#center')).toBeTruthy()
        expect(container.querySelector('section#next-steps')).toBeTruthy()
        expect(container.querySelector('section#spacer')).toBeTruthy()
        expect(container.querySelectorAll('div.ticks')).toHaveLength(2)
    })
})