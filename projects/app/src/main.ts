import { bootstrapApplication } from '@angular/platform-browser';
import { provideTailormap, TailormapRootComponent } from '@tailormap-viewer/core';
import { planmonitorWonenProvider } from '@b3p/planmonitor-wonen';
import { environment } from './environments/environment';

bootstrapApplication(TailormapRootComponent, {
  providers: [
    provideTailormap(environment),
    planmonitorWonenProvider(),
  ],
}).catch(error => console.error(error));
