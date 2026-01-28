# skylily-log

Structured logging.

```bash
sky-log info "Server started"
sky-log error "Failed" --json
```

```ts
import { logger } from 'skylily-log';
logger.info('Hello', { user: 'test' });
```

MIT © Skylily 🌸
