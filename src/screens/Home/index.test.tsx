import i18next from 'i18next';

import { usePostsQuery } from '@/services/posts';
import '@/translations';
import { render } from '@/utils/test';

import Home from '.';

jest.mock('@/services/posts', () => ({ usePostsQuery: jest.fn() }));

const mockPostsQuery = (result: object) => {
  jest
    .mocked(usePostsQuery)
    .mockReturnValue(result as ReturnType<typeof usePostsQuery>);
};

describe('Home', () => {
  beforeEach(async () => {
    await i18next.changeLanguage('en');
    mockPostsQuery({ isSuccess: true, data: [] });
  });

  it('shows English copy by default', async () => {
    const { getByText } = await render(<Home />);

    expect(getByText('Change language: en')).toBeTruthy();
    expect(getByText('React Query sample')).toBeTruthy();
    expect(getByText('No title')).toBeTruthy();
    expect(getByText('Logout')).toBeTruthy();
  });

  it('shows Vietnamese copy when the language is vi', async () => {
    await i18next.changeLanguage('vi');
    const { getByText } = await render(<Home />);

    expect(getByText('Đổi ngôn ngữ: vi')).toBeTruthy();
    expect(getByText('Ví dụ React Query')).toBeTruthy();
    expect(getByText('Không có tiêu đề')).toBeTruthy();
    expect(getByText('Đăng xuất')).toBeTruthy();
  });

  it('shows the fallback error copy when the error is not an Error', async () => {
    mockPostsQuery({ isError: true, error: 'boom' });
    const { getByText } = await render(<Home />);

    expect(getByText('Request failed')).toBeTruthy();
  });
});
