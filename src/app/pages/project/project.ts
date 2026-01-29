import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface Task {
  name: string;
  description: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  duration?: number;
  output?: string;
}

@Component({
  selector: 'app-project',
  imports: [
    CommonModule,
    NgClass,
    FormsModule,
    DatePipe
  ],
  standalone: true,
  templateUrl: './project.html',
  styleUrls: ['./project.css']
})
export class Project implements OnInit, AfterViewChecked {
  @ViewChild('chatMessages') private chatMessagesContainer!: ElementRef;

  messages: Message[] = [];
  tasks: Task[] = [];
  userInput: string = '';
  isTyping: boolean = false;
  chatStatus: string = 'Ready';

  private shouldScrollToBottom = false;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    // Initial greeting
    this.addAssistantMessage(
      "Hello! I'm Genesis AI. I'll help you build and deploy your project. Tell me about what you'd like to create."
    );
  }

  ngAfterViewChecked() {
    if (this.shouldScrollToBottom) {
      this.scrollToBottom();
      this.shouldScrollToBottom = false;
    }
  }

  sendMessage() {
    console.log('Send message called');
    if (!this.userInput.trim() || this.isTyping) {
      console.log('Message blocked - empty or typing');
      return;
    }

    const userMessage = this.userInput.trim();
    console.log('Sending message:', userMessage);
    this.addUserMessage(userMessage);
    this.userInput = '';
    this.cdr.detectChanges();

    // Simulate AI processing
    this.processUserRequest(userMessage);
  }

  onEnterPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  private addUserMessage(content: string) {
    console.log('Adding user message:', content);
    this.messages.push({
      role: 'user',
      content,
      timestamp: new Date()
    });
    this.shouldScrollToBottom = true;
    this.cdr.detectChanges();
  }

  private addAssistantMessage(content: string) {
    console.log('Adding assistant message:', content);
    this.messages.push({
      role: 'assistant',
      content,
      timestamp: new Date()
    });
    this.shouldScrollToBottom = true;
    this.cdr.detectChanges();
  }

  private scrollToBottom() {
    try {
      if (this.chatMessagesContainer && this.chatMessagesContainer.nativeElement) {
        this.chatMessagesContainer.nativeElement.scrollTop =
          this.chatMessagesContainer.nativeElement.scrollHeight;
      }
    } catch (err) {
      console.error('Error scrolling:', err);
    }
  }

  private async processUserRequest(userMessage: string) {
    console.log('Processing user request');
    this.isTyping = true;
    this.chatStatus = 'Processing...';
    this.cdr.detectChanges();

    // Wait a bit before responding
    await this.delay(1500);

    // First response
    const projectType = this.extractProjectType(userMessage);
    console.log('Detected project type:', projectType);

    this.addAssistantMessage(
      "Great! I understand you want to build a " + projectType +
      ". Let me break this down into tasks and get started."
    );
    this.isTyping = false;
    this.cdr.detectChanges();

    await this.delay(1000);

    // Start creating tasks
    console.log('Creating project tasks');
    this.chatStatus = 'Executing Tasks';
    this.createProjectTasks(userMessage);
    this.cdr.detectChanges();

    await this.delay(1000);
    this.isTyping = true;
    this.cdr.detectChanges();

    await this.delay(2000);
    this.addAssistantMessage(
      "I've created a task execution plan. The system will now begin implementing your project step by step."
    );
    this.isTyping = false;
    this.cdr.detectChanges();

    // Start executing tasks
    await this.executeTasks();
  }

  private extractProjectType(message: string): string {
    const lowerMessage = message.toLowerCase();
    if (lowerMessage.includes('website') || lowerMessage.includes('web app')) {
      return 'web application';
    } else if (lowerMessage.includes('api') || lowerMessage.includes('backend')) {
      return 'REST API backend';
    } else if (lowerMessage.includes('dashboard')) {
      return 'dashboard application';
    } else if (lowerMessage.includes('mobile')) {
      return 'mobile application';
    }
    return 'full-stack application';
  }

  private createProjectTasks(userMessage: string) {
    this.tasks = [
      {
        name: 'Project Analysis',
        description: 'Analyzing requirements and creating project structure',
        status: 'pending'
      },
      {
        name: 'Frontend Setup',
        description: 'Generating React components and UI layout',
        status: 'pending'
      },
      {
        name: 'Backend API',
        description: 'Creating REST API endpoints and database schema',
        status: 'pending'
      },
      {
        name: 'Authentication',
        description: 'Implementing user authentication and authorization',
        status: 'pending'
      },
      {
        name: 'Database Setup',
        description: 'Configuring PostgreSQL database and migrations',
        status: 'pending'
      },
      {
        name: 'Testing',
        description: 'Running unit tests and integration tests',
        status: 'pending'
      },
      {
        name: 'Docker Configuration',
        description: 'Creating Dockerfiles and docker-compose setup',
        status: 'pending'
      },
      {
        name: 'Infrastructure',
        description: 'Provisioning cloud infrastructure with Terraform',
        status: 'pending'
      }
    ];
    console.log('Created tasks:', this.tasks.length);
  }

  private async executeTasks() {
    console.log('Starting task execution');
    for (let i = 0; i < this.tasks.length; i++) {
      console.log(`Starting task ${i + 1}/${this.tasks.length}: ${this.tasks[i].name}`);

      // Mark as running
      this.tasks[i].status = 'running';
      this.cdr.detectChanges();

      // Simulate execution time
      const duration = Math.random() * 2 + 1.5; // 1.5-3.5 seconds
      await this.delay(duration * 1000);

      // Mark as completed
      this.tasks[i].status = 'completed';
      this.tasks[i].duration = parseFloat(duration.toFixed(1));
      this.tasks[i].output = this.getTaskOutput(this.tasks[i].name);
      this.cdr.detectChanges();

      console.log(`Completed task ${i + 1}: ${this.tasks[i].name}`);

      // Add assistant message for important milestones
      if (i === 2) {
        this.isTyping = true;
        this.cdr.detectChanges();
        await this.delay(1000);
        this.addAssistantMessage("Backend API has been generated with 8 endpoints. Database schema is ready.");
        this.isTyping = false;
        this.cdr.detectChanges();
      } else if (i === this.tasks.length - 1) {
        this.isTyping = true;
        this.cdr.detectChanges();
        await this.delay(1500);
        this.addAssistantMessage(
          "All tasks completed successfully! Your project is ready to deploy. Click 'Deploy Project' to push it to production."
        );
        this.isTyping = false;
        this.chatStatus = 'Completed';
        this.cdr.detectChanges();
      }
    }
    console.log('All tasks completed');
  }

  private getTaskOutput(taskName: string): string {
    const outputs: { [key: string]: string } = {
      'Project Analysis': '✓ Structure created • 15 files generated',
      'Frontend Setup': '✓ React 18.2 • TailwindCSS • 12 components',
      'Backend API': '✓ Express 4.18 • 8 endpoints • JWT auth',
      'Authentication': '✓ JWT tokens • bcrypt hashing • refresh tokens',
      'Database Setup': '✓ PostgreSQL 15 • 6 tables • migrations ready',
      'Testing': '✓ 24 tests passed • 98% coverage',
      'Docker Configuration': '✓ Multi-stage build • optimized images',
      'Infrastructure': '✓ AWS resources • Auto-scaling • Load balancer'
    };
    return outputs[taskName] || '✓ Task completed';
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Computed properties
  get completedTasks(): number {
    return this.tasks.filter(t => t.status === 'completed').length;
  }

  get totalTasks(): number {
    return this.tasks.length;
  }

  get progressPercentage(): number {
    if (this.tasks.length === 0) return 0;
    return (this.completedTasks / this.totalTasks) * 100;
  }

  get hasRunningTasks(): boolean {
    return this.tasks.some(t => t.status === 'running');
  }

  get allTasksCompleted(): boolean {
    return this.tasks.length > 0 &&
      this.tasks.every(t => t.status === 'completed');
  }

  // Action methods
  pauseExecution() {
    console.log('Execution paused');
    this.chatStatus = 'Paused';
    this.addAssistantMessage('Execution paused. You can review the current progress.');
    this.cdr.detectChanges();
  }

  stopExecution() {
    console.log('Execution stopped');
    this.chatStatus = 'Stopped';
    this.tasks.forEach(task => {
      if (task.status === 'running' || task.status === 'pending') {
        task.status = 'pending';
      }
    });
    this.addAssistantMessage('Execution stopped. Tasks have been reset.');
    this.cdr.detectChanges();
  }

  deployProject() {
    console.log('Deploying project...');
    this.chatStatus = 'Deploying...';
    this.addAssistantMessage(
      'Deploying your project to production... This may take a few minutes.'
    );
    this.cdr.detectChanges();

    // Simulate deployment
    setTimeout(() => {
      this.chatStatus = 'Deployed';
      this.addAssistantMessage(
        '🎉 Deployment successful! Your project is now live at: https://your-app-xyz123.vercel.app'
      );
      this.cdr.detectChanges();
    }, 3000);
  }
}
