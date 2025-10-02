import {CGFobject} from '../lib/CGF.js';
/**
 * MyUnitCube
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCube extends CGFobject {
	constructor(scene) {
		super(scene);
		this.initBuffers();
	}
	
	initBuffers() {
		this.vertices = [
			-0.5, -0.5, -0.5,  	// 0 - Vértice inferior esquerdo traseiro
            0.5, -0.5, -0.5,  	// 1 - Vértice inferior direito traseiro
            -0.5,  0.5, -0.5,  	// 2 - Vértice superior direito traseiro
            0.5,  0.5, -0.5,  	// 3 - Vértice superior esquerdo traseiro
            -0.5, -0.5,  0.5,  	// 4 - Vértice inferior esquerdo frontal
            0.5, -0.5,  0.5,  	// 5 - Vértice inferior direito frontal
            -0.5,  0.5,  0.5,  	// 6 - Vértice superior direito frontal
            0.5,  0.5,  0.5,   	// 7 - Vértice superior esquerdo frontal
			-0.5, -0.5, -0.5,  	// 8 - Vértice inferior esquerdo traseiro
            0.5, -0.5, -0.5,  	// 9 - Vértice inferior direito traseiro
            -0.5,  0.5, -0.5,  	// 10 - Vértice superior direito traseiro
            0.5,  0.5, -0.5,  	// 11 - Vértice superior esquerdo traseiro
            -0.5, -0.5,  0.5,  	// 12 - Vértice inferior esquerdo frontal
            0.5, -0.5,  0.5,  	// 13 - Vértice inferior direito frontal
            -0.5,  0.5,  0.5,  	// 14 - Vértice superior direito frontal
            0.5,  0.5,  0.5,   	// 15 - Vértice superior esquerdo frontal
			-0.5, -0.5, -0.5,  	// 16 - Vértice inferior esquerdo traseiro
            0.5, -0.5, -0.5,  	// 17 - Vértice inferior direito traseiro
            -0.5,  0.5, -0.5,  	// 18 - Vértice superior direito traseiro
            0.5,  0.5, -0.5,  	// 19 - Vértice superior esquerdo traseiro
            -0.5, -0.5,  0.5,  	// 20 - Vértice inferior esquerdo frontal
            0.5, -0.5,  0.5,  	// 21 - Vértice inferior direito frontal
            -0.5,  0.5,  0.5,  	// 22 - Vértice superior direito frontal
            0.5,  0.5,  0.5   	// 23 - Vértice superior esquerdo frontal
		];

		//Counter-clockwise reference of vertices
		this.indices = [
			// Face traseira plano xOy (z = -0.5)
			2, 1, 0,  2, 3, 1,
			// Face frontal plano xOy (z = 0.5)
            4, 5, 7,  7, 6, 4,
			// Face esquerda plano yOz (x = -0.5)
            6, 2, 0,  0, 4, 6,
			// Face direita plano yOz (x = 0.5)
            7, 5, 1,  1, 3, 7,
			// Face inferior plano xOz (y = -0.5)
            0, 1, 5,  5, 4, 0,
			// Face superior plano xOz (y = 0.5)
            6, 7, 3,  3, 2, 6
		];

		this.normals = [
			0, 0, -1,  	// 0 - Vértice inferior esquerdo traseiro
            0, 0, -1,  	// 1 - Vértice inferior direito traseiro
            0, 0, -1,  	// 2 - Vértice superior direito traseiro
            0, 0, -1,  	// 3 - Vértice superior esquerdo traseiro
            0, 0, 1,  	// 4 - Vértice inferior esquerdo frontal
            0, 0, 1,  	// 5 - Vértice inferior direito frontal
            0, 0, 1,  	// 6 - Vértice superior direito frontal
            0, 0, 1,   	// 7 - Vértice superior esquerdo frontal
			0, -1, 0,  	// 8 - Vértice inferior esquerdo traseiro
            0, -1, 0,  	// 9 - Vértice inferior direito traseiro
            0, 1, 0,  	// 10 - Vértice superior direito traseiro
            0, 1, 0,  	// 11 - Vértice superior esquerdo traseiro
            0, -1, 0, 	// 12 - Vértice inferior esquerdo frontal
            0, -1, 0,  	// 13 - Vértice inferior direito frontal
            0, 1, 0,  	// 14 - Vértice superior direito frontal
            0, 1, 0,   // 15 - Vértice superior esquerdo frontal
			-1, 0, 0,  	// 16 - Vértice inferior esquerdo traseiro
			1, 0, 0,  	// 17 - Vértice inferior direito traseiro
            -1, 0, 0,  	// 18 - Vértice superior direito traseiro
            1, 0, 0,  	// 19 - Vértice superior esquerdo traseiro
            -1, 0, 0,  	// 20 - Vértice inferior esquerdo frontal
			1, 0, 0,  	// 21 - Vértice inferior direito frontal
            -1, 0, 0,  	// 22 - Vértice superior direito frontal
            1, 0, 0,   	// 23 - Vértice superior esquerdo frontal
        ];

		//The defined indices (and corresponding vertices)
		//will be read in groups of three to draw triangles
		this.primitiveType = this.scene.gl.TRIANGLES;

		this.initGLBuffers();
	}
}

