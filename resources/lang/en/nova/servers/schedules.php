<?php

return [
  'title' => 'Schedules',
  'noSchedules' => 'There are no schedules configured for this server.',

  'name' => 'Name',
  'schedule' => 'Schedule', // cron schedule

  'minute' => 'Minute',
  'hour' => 'Hour',
  'dayOfMonth' => 'Day of month',
  'dayMonth' => 'Day (month)',
  'month' => 'Month',
  'dayOfWeek' => 'Day of week',
  'dayWeek' => 'Day (week)',

  'active' => 'Active',
  'inactive' => 'Inactive',
  'processing' => 'Processing...',

  'addNewTask' => 'Add a new task',
  'delete' => 'Delete schedule',
  'runNow' => 'Run schedule now',

  'lastRun' => 'Last run: {{date, datetime}}',
  'lastRunNever' => 'Last run: n/a',

  'nextRun' => 'Next run: {{date, datetime}}',
  'nextRunNever' => 'Next run: n/a',

  'tasks' => [
    'command' => 'Send Command',
    'power' => 'Send Power Action',
    'backup' => 'Create Backup',
    'unknown' => 'Unknown Action',

    'backupIgnoring' => 'Ignoring files and folders:',

    'continueOnFailure' => 'Continues on Failure',
    'delay' => '{{task.timeOffset}}s later', // seconds

    'edit' => 'Edit scheduled task',
    'delete' => 'Delete scheduled task',

    'deleteDialog' => [
      'title' => 'Confirm task deletion',
      'confirm' => 'Delete task',
      'flavorText' => 'Are you sure you want to delete this task? This action cannot be undone.',
    ],
  ],

  'edit' => [
    'createBtn' => 'Create schedule',
    'editBtn' => 'Edit schedule',

    'createTitle' => 'Create a schedule',
    'editTitle' => 'Edit schedule',

    'name' => 'Schedule name',
    'nameDesc' => 'A human readable identifier for this schedule.',

    'onlyWhenOnline' => 'Only when server is online',
    'onlyWhenOnlineDesc' => 'Only execute this schedule when the server is in a running state.',

    'enabled' => 'Schedule enabled',
    'enabledDesc' => 'This schedule will be executed automatically if enabled.',

    'cronHelper' => "The schedule system uses the Cron syntax for defining schedules. If you need help understanding the syntax, you can use <1>Cron Helper</1>.",

    'save' => 'Save changes',
  ],

  'deleteDialog' => [
    'title' => 'Delete schedule?',
    'confirm' => 'Delete',
    'flavorText' => 'All tasks will be removed and any running processes will be terminated.',
  ],

  'taskDetails' => [
    'editTitle' => 'Edit task',
    'createTitle' => 'Create a task',

    'timeOffset' => 'Time offset (in seconds)',
    'timeOffsetDesc' => 'The amount of time to wait after the previous task executes before running this one. If this is the first task on a schedule this will not be applied.',

    'payload' => 'Payload',
    'power' => [
      'start' => 'Start the server',
      'restart' => 'Restart the server',
      'stop' => 'Stop the server',
      'kill' => 'Terminate the server',
    ],

    'ignored' => 'Ignored files',
    'ignoredDesc' => 'Optional. Include the files and folders to be excluded in this backup. By default, the contents of your .pteroignore file will be used. If you have reached your backup limit, the oldest backup will be rotated.',

    'continueOnFailure' => 'Continue on Failure',
    'continueOnFailureDesc' => 'Future tasks will be run when this task fails.',

    'save' => 'Save changes',
    'create' => 'Create task',

    'errors' => [
      'payloadReq' => 'A task payload must be provided.',
      'timeOffsetType' => 'The time offset must be a vaild number between 0 and 900.',
      'timeOffsetReq' => 'A time offset must be provided.',
      'timeOffsetMin' => 'The time offset must be at least 0 seconds.',
      'timeOffsetMax' => 'The time offset must be less than 900 seconds.',

      'backup' => 'A backup task cannot be created when the server\'s backup limit is set to 0.',
    ],
  ],
];
