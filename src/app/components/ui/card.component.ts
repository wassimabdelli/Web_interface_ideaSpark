import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      [class]="'bg-surface text-text-primary flex flex-col gap-6 rounded-xl border border-border ' + className"
    >
      <ng-content></ng-content>
    </div>
  `
})
export class CardComponent {
  @Input() className = '';
}

@Component({
  selector: 'app-card-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      [class]="'@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 ' + className"
    >
      <ng-content></ng-content>
    </div>
  `
})
export class CardHeaderComponent {
  @Input() className = '';
}

@Component({
  selector: 'app-card-title',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h4 [class]="'leading-none font-semibold text-lg ' + className">
      <ng-content></ng-content>
    </h4>
  `
})
export class CardTitleComponent {
  @Input() className = '';
}

@Component({
  selector: 'app-card-description',
  standalone: true,
  imports: [CommonModule],
  template: `
    <p [class]="'text-text-secondary text-sm ' + className">
      <ng-content></ng-content>
    </p>
  `
})
export class CardDescriptionComponent {
  @Input() className = '';
}

@Component({
  selector: 'app-card-content',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="'px-6 [&:last-child]:pb-6 ' + className">
      <ng-content></ng-content>
    </div>
  `
})
export class CardContentComponent {
  @Input() className = '';
}

@Component({
  selector: 'app-card-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="'flex items-center px-6 pb-6 ' + className">
      <ng-content></ng-content>
    </div>
  `
})
export class CardFooterComponent {
  @Input() className = '';
}