import i18next from 'i18next';

import '@/translations';
import { render } from '@/utils/test';

import SignIn from '.';

describe('SignIn', () => {
  it('shows English copy by default', async () => {
    const { getByText } = await render(<SignIn />);

    expect(getByText('Sign In')).toBeTruthy();
    expect(getByText('Email')).toBeTruthy();
    expect(getByText('Password')).toBeTruthy();
    expect(getByText('Submit')).toBeTruthy();
  });

  it('shows Vietnamese copy when the language is vi', async () => {
    await i18next.changeLanguage('vi');
    const { getByText } = await render(<SignIn />);

    expect(getByText('Đăng nhập')).toBeTruthy();
    expect(getByText('Email')).toBeTruthy();
    expect(getByText('Mật khẩu')).toBeTruthy();
    expect(getByText('Gửi')).toBeTruthy();
  });
});
