import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import i18n from '../../../i18n';
import RegisterForm from '../../register/registerForm';
import LegalDocumentView from '../LegalDocumentView';
import LegalPageShell from '../LegalPageShell';

describe('Legal documents and Register agreement flow', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('vi');
  });

  it('renders Terms and Privacy with Director Jos Nguyễn and the red seal in Vietnamese', () => {
    const { rerender } = render(<LegalDocumentView docType="terms" />);
    expect(
      screen.getByRole('heading', { name: 'Điều khoản sử dụng & Quy chế hoạt động sàn' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Jos Nguyễn')).toBeInTheDocument();
    expect(screen.getByText('ĐÃ BAN HÀNH')).toBeInTheDocument();
    expect(screen.getAllByText('NX-2026/QC-TMĐT').length).toBeGreaterThan(0);

    rerender(<LegalDocumentView docType="privacy" />);
    expect(
      screen.getByRole('heading', { name: 'Chính sách Bảo vệ Dữ liệu Cá nhân & Quyền riêng tư' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Jos Nguyễn')).toBeInTheDocument();
    expect(screen.getAllByText('NX-2026/CS-BM').length).toBeGreaterThan(0);
  });

  it('renders English legal documents with Executive Director Jos Nguyen', async () => {
    await i18n.changeLanguage('en');
    render(
      <MemoryRouter>
        <LegalPageShell docType="terms" />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { name: 'Terms of Use & Platform Operating Rules' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Jos Nguyen')).toBeInTheDocument();
    expect(screen.getByText('PROMULGATED')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View Privacy Policy/i })).toHaveAttribute(
      'href',
      '/privacy',
    );
  });

  it('opens legal modal from RegisterForm, switches tabs, and checks agreement on accept', () => {
    render(<RegisterForm />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();

    fireEvent.click(screen.getByRole('button', { name: 'Điều khoản sử dụng & Quy chế sàn' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Điều khoản sử dụng & Quy chế hoạt động sàn' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Chính sách bảo mật' }));
    expect(
      screen.getByRole('heading', { name: 'Chính sách Bảo vệ Dữ liệu Cá nhân & Quyền riêng tư' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Tôi đã đọc & Đồng ý' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(checkbox).toBeChecked();
  });
});
