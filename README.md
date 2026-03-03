# Ropilot

Ropilot là một web app chat Claude đơn giản, có:
- Chọn model đang được cấu hình cho tài khoản hiện tại.
- Gửi prompt và nhận phản hồi trực tiếp.
- Tuỳ chỉnh system prompt.

## Lưu ý về "Claude AI Pro account"
Claude Pro (gói trên claude.ai) **không cung cấp API key trực tiếp**. App này dùng Anthropic API key (`CLAUDE_API_KEY`).

Nếu bạn muốn model list giống tài khoản hiện tại, hãy khai báo danh sách model trong `CLAUDE_MODELS`.

## Cài đặt

```bash
npm install
cp .env.example .env
# sửa CLAUDE_API_KEY trong .env
npm run dev
```

Mở: `http://localhost:3000`

## API

### `GET /api/models`
Trả về provider và danh sách model đang khả dụng theo cấu hình.

### `POST /api/chat`
Body JSON:

```json
{
  "model": "claude-3-5-sonnet-latest",
  "systemPrompt": "Bạn là trợ lý code",
  "message": "Viết hàm fizzbuzz bằng JS"
}
```
