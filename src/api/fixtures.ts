import { notifications } from './fixtures/notifications';


export type Fixture = (url: string, init: RequestInit) => unknown | undefined;


/** 
 * REGISTER FIXTURE NAMES HERE!!!!!!!!
 * 
 * :....         ..:-==-=+++++=+======++++****######*-::........:::
 * =========--:-===+++===+**++***+********+-:-*####*+======:..:::::
 * +++===+++++++++=-::. .....                :=+++++======-.       
 * %%#*+++++++++++=.                    .:=***++++++++===------.   
 * *###%%%%%%@@@@@@@@@@@@@@%@@@@@@@@@@@%%%%%##**++*****+: .:::.    
 * %%%%@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@%%%@%%%%####**:           
 * %%%%#####%%%%%%@@@%%@@@@@%%%%%%%%%%#######%%%%%%%%%#=           
 * .         .-++*##%%%@@@@@%%##**+=:         ..-+#%@@@%*-.        
 * .           :*#%%%%@@@@@@@%%%##+.          :-+#%@@@@@%%%*-.     
 * %%#*++++*****#%%%%@@@@@@@@@%%%#*+*######%%@@@@@@@@%%####%%+.    
 * @@@@@@@@@@@%%%##%%%@@%%%%%%%%##%%@@@@@@@@@@@%%%####*#####*=.    
 * #%%%@@@@@@@%%#***#######******#%%@@@@@%%%%%#*+++==+++****+:     
 * **###%%%%%@%%*=:..:--:::...:=*#%%%%%%%#####**+==-===+++***:     
 * *##**###########*+-.....=+*######****++****#*+==---=++*#*=.     
 * ==++============--::. .:---====---============+++++***#%%%*=.   
 * ===--:::....                    ...::::::---==++++**##%%%@%%%#=:
 * ---:::..................::::..........::--==++**###%%%%%%@%%@@%%
 * =====----::::...................::::---==++**###%%%%%%%%%%@@@@@@
 * ****+++====---:::::::::....:::-----==++++**####%%%%%%%%%%%%%%%%%
 */
const FIXTURE_REGISTRY = {
  notifications,
} as const;



const enabledFixtures: Fixture[] = (process.env.NEXT_PUBLIC_ENABLED_FIXTURES ?? '')
  .split(',')
  .map((name) => name.trim())
  .flatMap((name) => {
    const fixture = FIXTURE_REGISTRY[name];
    if (!fixture) console.warn(`[fixtures] unknown fixture "${name}". Available: ${Object.keys(FIXTURE_REGISTRY).join(', ')}`);
    return fixture? [fixture] : [];
  });

// try getting a fixture to handle the URL and method.
// if nothing handles it then returns undefined, otherwise returns the return val
export function runFixtures(url: string, init: RequestInit): unknown | undefined {
  for (const fixture of enabledFixtures) {
    const result = fixture(url, init);
    if (result !== undefined) return result;
  }
  return undefined;
}
