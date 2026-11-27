import { type CommonMatchPageProps } from '../types';

import { MatchPage as MatchPage__bf2026 } from './bf2026/MatchPage';
import { MatchPage as MatchPage__cs3600_sp2026 } from './cs3600_sp2026/MatchPage';
import { MatchPage as MatchPage__connect4 } from './connect4/MatchPage';
import { MatchPage as MatchPage__cs6601_fa2026 } from './cs6601_fa2026/MatchPage';
import { MatchPage as MatchPage__hex } from './hex/MatchPage';


/** 
 * REGISTER MATCH PAGES PER COMPETITION HERE!!!!!!!!
 * REGISTER MATCH PAGES PER COMPETITION HERE!!!!!!!!
 * REGISTER MATCH PAGES PER COMPETITION HERE!!!!!!!!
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
const GAME_REGISTRY = {
	bf2026: MatchPage__bf2026,
	cs3600_sp2026: MatchPage__cs3600_sp2026,
	connect4: MatchPage__connect4,
	cs6601_fa2026: MatchPage__cs6601_fa2026,
	gomoku_internal: MatchPage__cs6601_fa2026,
	hex: MatchPage__hex,
} as const;

/** 
 * get the page for a specific game slug.
 * If null, there isnt a registered page for that game yet,
 * so redirect to notfound (or handle some other way)
*/
export function getMatchPage(slug: string): React.FC<CommonMatchPageProps> | null {
	return GAME_REGISTRY[slug] ?? null;
}
