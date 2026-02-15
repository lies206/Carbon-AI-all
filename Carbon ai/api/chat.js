const API_KEY = process.env.QWEN_API_KEY || 'sk-4eae3909ff47403094c55e62ce6cc339';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: '消息不能为空' });
    }

    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'qwen-turbo',
        input: {
          messages: [
            {
              role: 'system',
              content: '你是珠海碳普惠小助手「珠小碳」，专门回答关于珠海碳普惠政策、积分规则、低碳生活等问题。回答要友好、简洁，使用emoji表情让对话更生动。'
            },
            {
              role: 'user',
              content: message
            }
          ]
        },
        parameters: {
          result_format: 'message'
        }
      })
    });

    const result = await response.json();

    if (response.ok && result.output && result.output.choices && result.output.choices[0]) {
      const reply = result.output.choices[0].message.content;
      return res.status(200).json({ reply });
    } else {
      const errorMsg = result.error?.message || '未知错误';
      return res.status(500).json({ error: `API调用失败: ${errorMsg}` });
    }
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ error: `服务器错误: ${error.message}` });
  }
}