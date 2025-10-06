// Define module declarations for route modules
declare module './routes/location.routes' {
  import { Router } from 'express';
  const router: Router;
  export default router;
}

declare module './routes/safety.routes' {
  import { Router } from 'express';
  const router: Router;
  export default router;
}

declare module './routes/legal.routes' {
  import { Router } from 'express';
  const router: Router;
  export default router;
}
