import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning';

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="getBadgeClasses()">
      <ng-content></ng-content>
    </div>
  `
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'default';
  @Input() className = '';

  getBadgeClasses(): string {
    const baseClasses = 'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2';
    
    const variantClasses = {
      default: 'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
      secondary: 'border-transparent bg-surface-secondary text-text-primary hover:bg-surface-secondary/80',
      destructive: 'border-transparent bg-error text-white hover:bg-error/80',
      outline: 'text-text-primary border-border',
      success: 'border-transparent bg-success/10 text-success hover:bg-success/20',
      warning: 'border-transparent bg-warning/10 text-warning hover:bg-warning/20'
    };

    return `${baseClasses} ${variantClasses[this.variant]} ${this.className}`;
  }
}