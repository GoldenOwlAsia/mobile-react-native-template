import { fireEvent, render } from '@/utils/test';

import Button from './Button';

describe('Button', () => {
  it('On press should be pressed', async () => {
    const mockedOnPress = jest.fn();
    const component = await render(
      <Button text="Button" onPress={mockedOnPress} />,
    );
    const buttonView = component.getByTestId('button-view');
    await fireEvent.press(buttonView);
    expect(mockedOnPress).toHaveBeenCalledTimes(1);
  });
});
