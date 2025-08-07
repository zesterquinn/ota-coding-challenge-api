/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import JobsController from '#controllers/jobs_controller'
import router from '@adonisjs/core/services/router'

router.get('/jobs', [JobsController, 'index'])
router.get('/jobs/:id', [JobsController, 'show'])
router.put('/jobs/:id/approve', [JobsController, 'approve'])
router.put('/jobs/:id/mark-as-spam', [JobsController, 'markAsSpam'])
router.get('/create', [JobsController, 'create'])
router.get('/get-all-jobs', [JobsController, 'getAllJobs'])