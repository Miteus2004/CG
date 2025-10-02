import {CGFobject} from '../lib/CGF.js';

/**
 * MyPrism
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - Number of sides
 * @param stacks - Number of stacks
 */
export class MyPrism extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];

        const angleIncrement = 2 * Math.PI / this.slices;
        const stackHeight = 1.0 / this.stacks;

        for (let stack = 0; stack < this.stacks; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const angle = slice * angleIncrement;
                const nextAngle = (slice + 1) * angleIncrement;
                const x1 = Math.cos(angle);
                const y1 = Math.sin(angle);
                const x2 = Math.cos(nextAngle);
                const y2 = Math.sin(nextAngle);

                // Vértices da base inferior do stack atual
                this.vertices.push(x1, y1, stack * stackHeight);
                this.vertices.push(x2, y2, stack * stackHeight);

                // Vértices da base superior do stack atual
                this.vertices.push(x1, y1, (stack + 1) * stackHeight);
                this.vertices.push(x2, y2, (stack + 1) * stackHeight);

                // Normais perpendiculares à face
                const normalX = (x1 + x2) / 2;
                const normalY = (y1 + y2) / 2;
                const length = Math.sqrt(normalX * normalX + normalY * normalY);
                const normalizedX = normalX / length;
                const normalizedY = normalY / length;

                this.normals.push(normalizedX, normalizedY, 0);
                this.normals.push(normalizedX, normalizedY, 0);
                this.normals.push(normalizedX, normalizedY, 0);
                this.normals.push(normalizedX, normalizedY, 0);

                // Índices para formar os triângulos das faces laterais
                const baseIndex = (stack * this.slices + slice) * 4;
                this.indices.push(baseIndex, baseIndex + 1, baseIndex + 2);
                this.indices.push(baseIndex + 1, baseIndex + 3, baseIndex + 2);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}