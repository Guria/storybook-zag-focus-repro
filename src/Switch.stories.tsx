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
		const canvas = within(canvasElement)
		const input = canvas.getByRole('checkbox', { name: 'Notifications' })
		await userEvent.click(input)
		await expect(input).toBeChecked()
	},
}
