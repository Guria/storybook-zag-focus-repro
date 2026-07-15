import { Switch } from '@ark-ui/react/switch'
import { expect, userEvent, within } from 'storybook/test'

const meta = {
	title: 'Switch',
	component: Switch.Root,
}

export default meta

export const Default = {
	render: () => (
		<Switch.Root>
			<Switch.Label>Notifications</Switch.Label>
			<Switch.Control>
				<Switch.Thumb />
			</Switch.Control>
			<Switch.HiddenInput />
		</Switch.Root>
	),
	play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
		// Storybook 10.4 keeps this as the native method. In 10.5 it becomes an
		// accessor, which is the incompatible behavior exercised by Zag below.
		await expect(Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'focus')?.value).toBeTypeOf(
			'function',
		)
		const canvas = within(canvasElement)
		const input = canvas.getByRole('checkbox', { name: 'Notifications' })
		await userEvent.click(input)
		await expect(input).toBeChecked()
	},
}
