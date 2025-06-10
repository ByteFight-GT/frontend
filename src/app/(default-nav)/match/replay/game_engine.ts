export class Board {
    map: number[][];

    last_move_a1: number[];
    last_move_b1: number[];
    width: number;
    height: number;
    p1_knight: string;
    p2_knight: string;

    constructor(width: number, height:number, p1_knight:string, p2_knight:string){
        this.map = new Array(height).fill(null).map(
            () => new Array(width).fill(0));
        this.last_move_a1 = [-1, -1];
        this.last_move_b1 = [-1, -1];
        this.width = width;
        this.height = height;
        this.p1_knight = p1_knight
        this.p2_knight = p2_knight

    }

    play_turn(move: (string|number)[]): void{
        let turn = 0
        let x:number = Number(move[0])
        let y:number = Number(move[1y])

        let arr:number[] = [];
        let player_enum:number = 0;

        if(turn % 2 == 0){
            arr = this.last_move_a1
            player_enum = 1;
        }  else if(turn % 2 == 1){
            arr = this.last_move_b1
            player_enum = 2;
        } 
        turn++;

    
        if(this.in_map(x, y) && this.map[y][x] == 0){
            let last_x:number = arr[0]
            let last_y:number = arr[1]

            if(this.in_map(last_x, last_y)) {
                this.map[last_y][last_x] = 3
            }

            this.map[y][x] = player_enum;

            arr[0] = x;
            arr[1] = y;
        } 
    }

    in_map(x:number, y:number): boolean{
        return x >= 0 && x < this.width && y >= 0 && y < this.height;
    }
   
    get_enum_map(): number[][] {
        let enum_map:number[][] = new Array(this.height).fill(null).map(
            () => new Array(this.width).fill(0));

        for(let i = 0; i< this.height; i++){
            for(let j = 0; j< this.width; j++){
                enum_map[i][j] = this.map[i][j];
            }
        }
        return enum_map;
    }

    
}



export enum Result {
    PLAYER_A = 0,
    PLAYER_B = 1,
    TIE = 2,
    ERROR = 3
}
