export interface TodoItem {
  id: string;
  name: string;
  status: 'completed' | 'pending';
  createTime: string;
  updateTime: string;
}