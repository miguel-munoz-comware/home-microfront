declare module 'next2/Button' {
  interface ButtonProps {
    onClick?: () => void;
    children: React.ReactNode;
    variant?: 'primary' | 'secondary';
  }
  
  const Button: React.ComponentType<ButtonProps>;
  export default Button;
}

declare module 'next2/UserCard' {
  interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
  }
  
  interface UserCardProps {
    user: User;
    onEdit?: () => void;
  }

  const UserCard: React.ComponentType<UserCardProps>;
  export default UserCard;
}