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
            0.5,  0.5,  0.5   	// 7 - Vértice superior esquerdo frontal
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

		//The defined indices (and corresponding vertices)
		//will be read in groups of three to draw triangles
		this.primitiveType = this.scene.gl.TRIANGLES;

		this.initGLBuffers();
	}
}

